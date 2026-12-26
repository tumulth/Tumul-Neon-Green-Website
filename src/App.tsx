import { useEffect, useState } from 'react';
import { buildHead, parsePath } from './seo';
import { getProject } from './data/projects';
import { RouterProvider, useRouter } from './router';
import { Navigation } from './components/Navigation';
import { ContactDrawer } from './components/ContactDrawer';
import { Footer } from './sections/Footer';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ProjectPage } from './pages/ProjectPage';
import { NotFound } from './pages/NotFound';

const Site = () => {
  const { path } = useRouter();
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);
  const route = parsePath(path);
  const project = route.name === 'project' ? getProject(route.id) : undefined;

  // Keep the tab title, description and canonical link in step with the page.
  useEffect(() => {
    const head = buildHead(path);
    document.title = head.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', head.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', head.canonical);
  }, [path]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#111]"
      >
        Skip to content
      </a>
      <Navigation onOpenContact={openContact} />
      <main id="main" key={path}>
        {route.name === 'home' && <HomePage onOpenContact={openContact} />}
        {route.name === 'work' && <WorkPage onOpenContact={openContact} />}
        {project && <ProjectPage project={project} onOpenContact={openContact} />}
        {(route.name === 'missing' || (route.name === 'project' && !project)) && <NotFound />}
      </main>
      <Footer onOpenContact={openContact} />
      <ContactDrawer isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
};

export default function App({ initialPath }: { initialPath: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <Site />
    </RouterProvider>
  );
}
