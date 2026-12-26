import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

// The soft moving light behind the hero. It is drawn at a third of the screen's resolution
// (it is a blur, nobody can tell), at 30 frames a second, and only while the hero is on screen.
// It drifts by itself and hangs lower where the mouse is. It keeps drifting when the computer asks
// for reduced motion, because it is slow, has no edges and carries nothing you need to read.

const VERT = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision mediump float;
uniform highp float uTime;
uniform vec2 uSize;
uniform float uBlend;
uniform float uLight;
uniform vec3 uMouse;
out vec4 outColor;

vec3 permute(highp vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(highp vec2 v) {
  const highp vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  highp vec2 i = floor(v + dot(v, C.yy));
  highp vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  highp vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  highp vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  highp vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec3 lime = vec3(0.784, 1.0, 0.0);
  vec3 orange = vec3(1.0, 0.584, 0.0);
  float middle = 0.5 + 0.28 * sin(uTime * 0.21);
  float away = (uv.x - middle) * 3.1;
  vec3 ramp = mix(lime, orange, exp(-away * away));
  float wave = snoise(vec2(uv.x * 2.0 + uTime * 0.12, uTime * 0.25)) * 0.55 + snoise(vec2(uv.x * 4.5 - uTime * 0.2, uTime * 0.32 + 7.0)) * 0.16;
  float near = (uv.x - uMouse.x) * 3.2;
  wave -= uMouse.z * (0.25 + 0.55 * (1.0 - uMouse.y)) * exp(-near * near);
  float height = exp(wave);
  float intensity = 0.6 * (uv.y * 2.0 - height + 0.2);
  float alpha = smoothstep(0.2 - uBlend * 0.5, 0.2 + uBlend * 0.5, intensity);
  if (uLight > 0.5) {
    float coverage = clamp(alpha * (0.55 + 0.45 * clamp(intensity, 0.0, 1.0)), 0.0, 0.86);
    outColor = vec4(mix(vec3(1.0), pow(ramp, vec3(1.2)), min(coverage * 1.08, 0.94)), 1.0);
  } else {
    outColor = vec4(intensity * ramp * alpha, alpha);
  }
}`;

export const Aurora: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const redraw = useRef<() => void>(() => {});
  themeRef.current = theme;

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return;

    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    const [uTime, uSize, uBlend, uLight, uMouse] = ['uTime', 'uSize', 'uBlend', 'uLight', 'uMouse'].map((n) => gl.getUniformLocation(program, n));

    let clock = 20;
    // Where the mouse is (0 to 1, from the bottom left) and how strongly it pulls. `at` follows `goal`.
    const at = { x: 0.5, y: 0.5, pull: 0 };
    const goal = { x: 0.5, y: 0.5, pull: 0 };
    const draw = () => {
      const light = themeRef.current === 'light';
      gl.uniform1f(uTime, clock);
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform1f(uBlend, light ? 0.85 : 0.7);
      gl.uniform1f(uLight, light ? 1 : 0);
      gl.uniform3f(uMouse, at.x, at.y, at.pull);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    redraw.current = draw;

    let frame = 0;
    let last = 0;
    const tick = (t: number) => {
      frame = requestAnimationFrame(tick);
      if (t - last < 32) return;
      clock += Math.min(t - last, 100) * 0.0021;
      at.x += (goal.x - at.x) * 0.09;
      at.y += (goal.y - at.y) * 0.09;
      at.pull += (goal.pull - at.pull) * 0.06;
      last = t;
      draw();
    };
    let onScreen = true;
    const update = () => {
      cancelAnimationFrame(frame);
      if (onScreen && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      canvas.width = Math.max(1, Math.round(width * 0.3));
      canvas.height = Math.max(1, Math.round(height * 0.3));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    });
    size.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    seen.observe(canvas);
    document.addEventListener('visibilitychange', update);
    const area = canvas.parentElement!;
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      goal.x = e.clientX / window.innerWidth;
      goal.y = 1 - e.clientY / window.innerHeight;
      goal.pull = 1;
    };
    const leave = () => {
      goal.pull = 0;
    };
    area.addEventListener('pointermove', move, { passive: true });
    area.addEventListener('pointerleave', leave);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', update);
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', leave);
      redraw.current = () => {};
    };
  }, []);

  useEffect(() => redraw.current(), [theme]);

  return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
};
