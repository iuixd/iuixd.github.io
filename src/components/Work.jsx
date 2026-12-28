import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Reveal from './Reveal';
import Consultant from "../assets/Consultant.svg";
import IBMLogo from "../assets/IBMLogo.svg";
import targetLogo from "../assets/targetLogo.svg";
import imLogo from "../assets/imLogo.svg";
import lightbeamaiLogo from "../assets/lightbeamaiLogo.webp";
import eucloidLogo from "../assets/eucloidLogo.webp";

const logoMap = {
  Consultant,
  IBMLogo,
  targetLogo,
  imLogo,
  lightbeamaiLogo,
  eucloidLogo,
};

const jobs = [
  {
    companyName: "Independent Consultant",
    designation: "UX Design Consultant",
    duration: "Oct 2026 to Present",
    logo: "Consultant",
    alt: "Independent Consultant Work",
  },
  {
    companyName: "Eucloid Data Solutions",
    designation: "UX Architect",
    duration: "Dec 2025 to Oct 2026",
    logo: "eucloidLogo",
    alt: "Eucloid Data Solutions",
  },
  {
    companyName: "Independent Consultant",
    designation: "UX Design Consultant",
    duration: "Oct 2024 to Dec 2025",
    logo: "Consultant",
    alt: "Independent Consultant Work",
  },
  {
    companyName: "IBM India Pvt Ltd",
    designation: "Senior Design Manager",
    duration: "Apr 2024 to Oct 2024",
    logo: "IBMLogo",
    alt: "IBM Logo",
  },
  {
    companyName: "Independent Consultant",
    designation: "UX Design Consultant",
    duration: "May 2023 to Apr 2024",
    logo: "Consultant",
    alt: "Independent Consultant Work",
  },
  {
    companyName: "Target Corp",
    designation: "Senior UX Manager",
    duration: "Aug 2022 to Apr 2023",
    logo: "targetLogo",
    alt: "Target Logo",
  },
  {
    companyName: "Innominds Software",
    designation: "Senior UX Manager",
    duration: "Sep 2021 to Jul 2022",
    logo: "imLogo",
    alt: "Innominds Logo",
  },
  {
    companyName: "Lightbeam",
    designation: "UX Design Consultant",
    duration: "Mar 2020 to Sep 2021",
    logo: "lightbeamaiLogo",
    alt: "Independent Consultant Work",
  },
];

const Work = () => (
  <section id="works" className="work-cards">
      <Reveal>
      <h2 className="work-header">
        <svg
          className="work-header-icon"
          viewBox="0 0 16 16"
        >
          <path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H1.5A1.5 1.5 0 0 0 0 4.5v8A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 14.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1zm0 1h3a.5.5 0 0 1 .5.5V3H6v-.5a.5.5 0 0 1 .5-.5m1.886 6.914L15 7.151V12.5a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5V7.15l6.614 1.764a1.5 1.5 0 0 0 .772 0M1.5 4h13a.5.5 0 0 1 .5.5v1.616L8.129 7.948a.5.5 0 0 1-.258 0L1 6.116V4.5a.5.5 0 0 1 .5-.5" />
        </svg>
        Work
      </h2>
      </Reveal>

      <div className="work-list">
        {jobs.map(({ companyName, designation, duration, logo, alt }) => (
          <Reveal key={`work-${duration}`}>
          <motion.div key={`${companyName}-${duration}`} id="work-item"
            className="work-wrapper cursor-default overflow-hidden">
            <div className="work">
              <div className="mr-2 shrink-0 items-center align-middle">
                <img
                  src={logoMap[logo]}
                  className="w-8 h-8"
                  alt={alt}
                  width="32"
                  height="32"
                  loading="lazy"
                />
              </div>
              <div>
                <p className="font-semibold whitespace-nowrap">{companyName}</p>
                <p className="text-turquoise-800">{designation}</p>
              </div>
            </div>
            <div className="work-duration">{duration}</div>
          </motion.div>
          </Reveal>
      ))}
      </div>
      <Reveal>
      <motion.a
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.1 }}
        className="group download-btn"
        href="https://www.dropbox.com/scl/fi/cwbwx8227xmfk59f1ur6z/Srikumar_Krishnan_Kutty_Resume.pdf?rlkey=obqcykrc97fa3grw9elatcm45&st=05s3lzm9&dl=0"
        target="_blank"
        rel="noopener noreferrer"
      >
        Download CV
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="download-btn-icon"
        >
          <path
            d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.a>
      </Reveal>
  </section>
);
export default Work;