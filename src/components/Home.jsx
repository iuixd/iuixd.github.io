import React from 'react';
import { useNavigate } from 'react-router-dom';
import Reveal from './Reveal';
import HeroSection from './HeroSection';
import ProjectCard from './ProjectCard';
import certBadges from '../assets/certBadges.webp';
import Work from './Work';
import Footer from './Footer';

function Home() {
  // eslint-disable-next-line no-unused-vars
  const navigate = useNavigate();
    return (
      <>

        <div
          className="nav-scrolltop-bar"
          x-bind:class="
          !scrolledFromTop
            ? 'bg-turquoise-500 opacity-0'
            : (window.innerWidth >= 768
                ? 'bg-turquoise-500 opacity-50'
                : 'bg-turquoise-500 opacity-90')"
        ></div>

        <div className="body-wrapper"
          data-page-name="home"
          x-data="{ pageName: $root.dataset.pageName }"
          x-init="$store.page.name = pageName"
        >
          <div className="body-container">

            <main className="footer-reveal-content">
              <HeroSection />

              <div className="content-wrapper">
                <div className="cert-wrapper">
                <Reveal>
                  <img
                    src={certBadges}
                    className="w-full max-w-2xl h-auto px-4 sm:px-0 object-contain mx-auto"
                    alt="Srikumar's Certificates"
                    width="882"
                    height="180"
                    loading="lazy"
                  />
                </Reveal>
                </div>

                <section id="projects-and-works" className='projects-and-works'>
                  <ProjectCard />
                  <Work />
                </section>

              </div>
            </main>
            <Footer />
          </div>
        </div>
      </>
    );
}

export default Home;
