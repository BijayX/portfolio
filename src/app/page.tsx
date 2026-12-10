import { About } from '@/components/about';
import { ClientWork } from '@/components/client-work';
import { Contact } from '@/components/contact';
import { Experience } from '@/components/experience';
import { FeaturedProject } from '@/components/featured-project';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Intro } from '@/components/intro';
import { OpenSource } from '@/components/open-source';
import { OtherProjects } from '@/components/other-projects';
import { Skills } from '@/components/skills';

const Home = () => (
  <>
    <Header />
    <main id="main" className="mx-auto max-w-[1040px] px-6">
      <Intro />
      <ClientWork />
      <FeaturedProject />
      <OpenSource />
      <Experience />
      <Skills />
      <About />
      <OtherProjects />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Home;
