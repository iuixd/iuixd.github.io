import React from "react";
import Reveal from "./Reveal";
import thumbnailLumenAI from "../assets/thumbnailLumenAI.webp";
import LumenaiLogo from "../assets/LumenaiLogo.gif";
import thumbnailDataPrivacy from "../assets/thumbnailDataPrivacy.webp";
import thumbnailPetAdoption from "../assets/thumbnailPetAdoption.webp";
import thumbnailZeroTrust from "../assets/thumbnailZeroTrust.webp";
import thumbnailUnifiedDashboard from "../assets/thumbnailUnifiedDashboard.webp";
import userResearch from "../assets/userResearch.webp";
import thumbnailDacor from "../assets/dacor-thumbnail.webp";
import thumbnailLumenAIDS from "../assets/lumen-ai-ds-thumbnail.webp";
import thumbnailEucloidMarketing from "../assets/eucloid-marketing-thumbnail.webp";
import thumbnailBayadaPayroll from "../assets/Bayada_Payroll_Automation.webp";
import thumbnailSamsungDAG from "../assets/Samsung-thumbnail.webp";

const thumbnails = {
  thumbnailSamsungDAG: { src: thumbnailSamsungDAG, width: 1672, height: 941 },
  thumbnailDacor: { src: thumbnailDacor, width: 1672, height: 941 },
  thumbnailLumenAIDS: { src: thumbnailLumenAIDS, width: 640, height: 360 },
  thumbnailEucloidMarketing: { src: thumbnailEucloidMarketing, width: 1672, height: 941 },
  thumbnailBayadaPayroll: { src: thumbnailBayadaPayroll, width: 1672, height: 941 },
  userResearch: { src: userResearch, width: 1600, height: 900 },
  LumenaiLogo: { src: LumenaiLogo, width: 459, height: 613 },
  thumbnailLumenAI: { src: thumbnailLumenAI, width: 800, height: 500 },
  thumbnailDataPrivacy: { src: thumbnailDataPrivacy, width: 800, height: 450 },
  thumbnailUnifiedDashboard: { src: thumbnailUnifiedDashboard, width: 760, height: 497 },
  thumbnailZeroTrust: { src: thumbnailZeroTrust, width: 734, height: 560 },
  thumbnailPetAdoption: { src: thumbnailPetAdoption, width: 800, height: 523 },
};

/*
 * Each project:
 *   title          shown as the card heading
 *   subtitle       optional line under the heading
 *   thumbnailAlt   optional; defaults to "Thumbnail of {title}"
 *   linkLabel      optional; defaults to "Case Study"
 *   link           optional; without it the card says the design process is available on request
 *   youtubeLink    optional; adds a play button over the thumbnail
 */
// Newest first.
const projects = [
  {
    thumbnail: "thumbnailSamsungDAG",
    thumbnailAlt: "Thumbnail of Samsung DAG Dynamic Audience Generator Usability Enhancement",
    date: "Aug 2026",
    title: "CRM - DAG - Usability Enhancement",
    description:
      "Improved Samsung’s Dynamic Audience Generator UX by simplifying campaign workflows, enhancing guidance, and streamlining analytics and segmentation.",
    badges: ["Enterprise UX", "Usability", "UX Design"],
    linkLabel: "UX Design Deliverables",
    link: "https://www.dropbox.com/scl/fo/isikk6my22lzqnw2tzxda/AEFtgbLjJAQuiSXxVpZ-Yb8?rlkey=u3enr6rybf70auoxoz5in5w35&st=wrhftls0&dl=0",
  },
  {
    thumbnail: "thumbnailLumenAIDS",
    date: "Jul 2026",
    title: "Lumen AI Design System",
    description: "Design tokens, accessible React components, and enterprise UI patterns for Lumen products.",
    badges: ["Design System", "Design Tokens", "Accessibility"],
    linkLabel: "View on GitHub",
    link: "https://github.com/iuixd/Lumen-AI-DS",
  },
  {
    thumbnail: "thumbnailBayadaPayroll",
    thumbnailAlt: "Thumbnail of BAYADA Payroll Automation QC App",
    date: "May 2026",
    title: "Payroll Automation QC App",
    description:
      "Designed an AI-assisted payroll quality control experience to simplify complex reviews, resolve exceptions and support accurate, auditable payroll submissions.",
    badges: ["Enterprise UX", "UX Design", "Product Design"],
    linkLabel: "UX Design Deliverables",
    link: "https://www.dropbox.com/scl/fo/kqtbm9ext1cjr7t7fe1uo/AFRfk4eUhw8QcH63ArBYGvI?rlkey=tp2atlba12175lsidscobjj5d&st=99gd43zg&dl=0",
  },
  {
    thumbnail: "thumbnailDacor",
    thumbnailAlt: "Thumbnail of Dacor Luxury Digital Experience Transformation",
    date: "Mar 2026",
    title: "Luxury Digital Experience Transformation",
    description:
      "UX audit and experience strategy for Dacor’s luxury appliance website, focusing on accessibility, navigation, product discovery and conversion.",
    badges: ["UX Audit", "UX Strategy", "Accessibility", "UX Design"],
    linkLabel: "UX Design Deliverables",
    link: "https://www.dropbox.com/scl/fo/ln4wqpyqjep0ypuizyhw6/AI6g0BXKZzKWbY1MKDJG3_k?rlkey=c19z1ptx0rkbjcctcywujqpxx&st=t5j810w2&dl=0",
  },
  {
    thumbnail: "thumbnailEucloidMarketing",
    thumbnailAlt: "Thumbnail of Eucloid Marketing & Brand Communication",
    date: "Feb 2026",
    title: "Marketing & Brand Communication",
    description:
      "Product marketing, enterprise sales collateral, corporate brochures and visual brand communication for Eucloid, including healthcare marketing.",
    badges: ["Marketing Design", "Brand Design", "Visual Design"],
    linkLabel: "Marketing Deliverables",
    link: "https://www.dropbox.com/scl/fi/6a0wtndeetlnmtxmifxe7/Eucloid-Marketing-Design-Deliverables.pdf?rlkey=zxymsglg9rolrxnhhsqzuh2kc&st=q567f6li&dl=0",
  },
  {
    thumbnail: "userResearch",
    date: "May 2025",
    title: "Smart Wealth, Smarter Guidance AI Solution",
    description:
      "Empowering wealth customers with clear, actionable AI-driven financial insights and human advisor collaboration for smarter financial decisions.",
    badges: ["User Research", "Product Design", "Design System"],
    link: "https://www.dropbox.com/scl/fi/3syi8lbwbmvndim3g541i/Case-Study-01-Wealth-App-AI-Driven-Experience.pdf?rlkey=f9n95i0p5qsgip12221sefwaz&st=wvd0dudl&dl=0",
  },
  {
    thumbnail: "userResearch",
    date: "Oct 2024",
    title: "User Research to Automate and Optimize RCM through CBM Integration in IBM Maximo",
    description:
      "Conducted primary and secondary user research to inform the automation and optimization of Reliability-Centered Maintenance (RCM) through integrated Condition-Based Monitoring (CBM) capabilities within IBM Maximo.",
    badges: ["User Research", "Team Collaboration", "Managed Team"],
    link: "https://www.dropbox.com/scl/fi/6fjmboffcqennvyzhhi3t/Case-Study-02-Automate-and-Optimize-RCM-with-CBM-Integration.pdf?rlkey=gdx7yozogic5x2gq3eockvhdi&st=9u6c6ym7&dl=0",
  },
  {
    thumbnail: "thumbnailLumenAI",
    youtubeLink: "https://www.youtube.com/watch?v=cMCYiHNBtq4",
    date: "Dec 2023",
    title: "Lumen AI Solutions",
    description:
      "Lumen AI simplifies document workflows with an intuitive interface powered by AI. Its features such as data extraction, validation and summarization help users process documents faster with accuracy and ease.",
    badges: ["User Research", "Product Design", "Design System"],
  },
  {
    thumbnail: "LumenaiLogo",
    // Portrait animated logo: keep the standard thumbnail width and match the Samsung
    // thumbnail's 1672x941 box, centred on white. The GIF has 3px of white above the
    // artwork but 88px below it, so top padding (6.85% of the width) balances the two
    // gaps and centres the artwork vertically.
    thumbnailClassName: "aspect-[1672/941] bg-white pt-[6.85%]",
    date: "June 2023",
    title: "Logo Design",
    description:
      "Lumen AI's modern logo symbolizes innovation, precision, and automation, using a radiant light motif and gradient tones to reflect its ability to illuminate insights from complex data.",
    badges: ["Logo Design", "Team Collaboration", "Animation"],
  },
  {
    thumbnail: "thumbnailDataPrivacy",
    youtubeLink: "https://www.youtube.com/watch?v=UwCw4N5_6SI",
    date: "Jan 2021",
    title: "Data security & privacy automation",
    description:
      "Help a data privacy and protection team in getting full visibility into data privacy risks and providing full control on PII security and risk remediation.",
    badges: ["User Research", "Product Design", "Design System"],
    link: "https://www.dropbox.com/scl/fi/twc10nxot3rp3otwmdc4x/Case-Study-03-Data-Security-Privacy-Automation.pdf?rlkey=4z15ur965rbhoo65bm6rz9u8z&st=orq5zy13&dl=0",
  },
  {
    thumbnail: "thumbnailUnifiedDashboard",
    date: "Mar 2020",
    title: "Unified Dashboard",
    subtitle: "with actionable security insights",
    description:
      "Designed dashboard to provide actionable security insights of the application groups, assets and network access for admin users to act-on.",
    badges: ["User Research", "Product Design"],
    link: "https://www.dropbox.com/scl/fi/8exq440g7csym7ceiomna/Case-Study-05-ColorToken-XShield-Dashboard.pdf?rlkey=x114gvby1eda4wg2mhdj935hm&st=hcpp4usr&dl=0",
  },
  {
    thumbnail: "thumbnailPetAdoption",
    youtubeLink: "https://www.youtube.com/watch?v=rYPZIdsFbAc&t=1s",
    date: "Mar 2020",
    title: "Pet Adoption App",
    description:
      "In India many pets are currently in shelters and pet-homes. Designed a mobile app that will help people looking for a new pet to connect with a right pet for them.",
    badges: ["User Research", "Product Design"],
    link: "https://www.dropbox.com/scl/fi/cvwbwioxa0r199o4v8am1/Case-Study-05-TakeMeHome-App.pdf?rlkey=idaqm9rsxkbhsnipzq2m7uthd&st=fbrd5dj4&dl=0",
  },
  {
    thumbnail: "thumbnailZeroTrust",
    youtubeLink: "https://www.youtube.com/watch?v=uW1a5iQ7u1Q&t=1s",
    date: "Dec 2018",
    title: "Zero-trust Network Security",
    description:
      "Redesign visibility of workload protection, applications flows with all network access to improve security monitoring and operational excellence.",
    badges: ["User Research", "Product Design"],
    link: "https://www.dropbox.com/scl/fi/pnqrjbkm0zv0f8hfeew1j/Case-Study-04-Zero-trust-Network-Security-Solution.pdf?rlkey=v5s0wbgwphxtvehyahvlymrrf&st=ztiylinz&dl=0",
  },
];

const ProjectCard = () => {
  return (
    <section id="projects" className="project-card">
      {projects.map(
        ({ thumbnail, thumbnailAlt, thumbnailClassName, youtubeLink, date, title, subtitle, description, badges, linkLabel = "Case Study", link }) => {
          const image = thumbnails[thumbnail];

          return (
            <Reveal key={title}>
              <div className="card-wrapper">
                <div className="card-thumbnail-wrapper">
                  {youtubeLink && (
                    <a
                      href={youtubeLink}
                      className="group video-play-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg
                        className="video-play-icon group-hover:fill-white min-[360px]:group-w-18 min-[360px]:group-h-18 sm:group-hover:w-9 sm:group-hover:h-9"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393" />
                      </svg>
                      <span className="sr-only">Play video: {title} (opens in a new tab)</span>
                    </a>
                  )}

                  <img
                    src={image.src}
                    className={thumbnailClassName ? `card-thumbnail-img ${thumbnailClassName}` : "card-thumbnail-img"}
                    alt={thumbnailAlt ?? `Thumbnail of ${title}`}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                  />
                </div>

                <div className="card-content-wrapper">
                  <div className="card-content card-content-date">{date}</div>
                  <h2 className="card-content-title">{title}</h2>
                  {subtitle && (
                    <p className="text-[13px] font-medium text-turquoise-900 mt-1 leading-tight">{subtitle}</p>
                  )}

                  <p className="card-content card-content-paragraph">{description}</p>

                  <h3 className="card-content card-content-subtitle">Responsibilities</h3>
                  <div>
                    {badges.map((badge) => (
                      <span key={badge} className="card-badge">{badge}</span>
                    ))}
                  </div>

                  {link ? (
                    <a
                      href={link}
                      className="card-content card-content-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {linkLabel}
                      <span className="sr-only"> (opens in a new tab)</span>
                      <svg className="card-link-icon" viewBox="0 0 16 16" aria-hidden="true">
                        <path
                          d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5"
                          strokeWidth="0.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0z"
                          strokeWidth="0.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  ) : (
                    <p className="card-content card-content-footer">
                      <i>Design process available upon request</i>
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          );
        }
      )}
    </section>
  );
};

export default ProjectCard;
