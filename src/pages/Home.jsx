import SiteHeader from '../components/site/SiteHeader';
import useReveal from '../components/site/useReveal';
import useSpotlight from '../components/site/useSpotlight';
import { Workflow } from '../components/site/Extras';
import {
  Hero,
  About,
  Impact,
  Experience,
  CaseStudies,
  Projects,
  Skills,
  Education,
  Contact,
  SiteFooter,
} from '../components/site/Sections';

export default function Home() {
  useReveal();
  useSpotlight();
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Impact />
        <Workflow />
        <Experience />
        <CaseStudies />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
