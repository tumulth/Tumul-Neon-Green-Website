import { useEffect, type RefObject } from 'react';

/**
 * Tells `move` where the mouse is, at most once per frame and in pixels from the element's own
 * corner, and calls `leave` when it goes. Touch is ignored: a finger is there to scroll.
 */
export const usePointer = <T extends HTMLElement>(ref: RefObject<T | null>, move: (x: number, y: number, el: T) => void, leave?: (el: T) => void) => {
  useEffect(() => {
    const el = ref.current!;
    let frame = 0;
    let at = { x: 0, y: 0 };
    const paint = () => {
      frame = 0;
      const b = el.getBoundingClientRect();
      move(at.x - b.left, at.y - b.top, el);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      at = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      leave?.(el);
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
    // The callbacks only read refs and the element, so they are set up once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
