import React from "react";
import { Link } from "react-router-dom";
import lovableLogo from "../assets/lovable-logo.svg";
import reactIcon from "../assets/react-icon.svg";
import supabaseLogo from "../assets/supabase-logo.svg";
import chatgptLogo from "../assets/chatgpt-logo.svg";
import typescriptLogo from "../assets/ts-logo.svg";
import cssLogo from "../assets/css-logo.svg";
import figmaLogo from "../assets/figma-logo.svg";
import githubLogo from "../assets/github-logo.svg";
import javascriptLogo from "../assets/javascript-logo.svg";
import claudeLogo from "../assets/claude-logo.svg";
import tailwindLogo from "../assets/tailwind-logo.svg";
import illustratorLogo from "../assets/Illustrator-logo.webp";
import photoshopLogo from "../assets/Photoshop-logo.webp";
import thumbnailLeakShield from "../assets/leakshield-thumbnail.webp";
import thumbnailEucloidMarketing from "../assets/eucloid-marketing-thumbnail.webp";
import thumbnailDacor from "../assets/dacor-thumbnail.webp";
import thumbnailBayadaPayroll from "../assets/Bayada_Payroll_Automation.webp";
import thumbnailiuixdCopilot from "../assets/iuixd-copilot-thumbnail.webp";
import thumbnailiuixdDesignConverter from "../assets/iuixd-design-converter-thumbnail.webp";
import thumbnailLumenAIDS from "../assets/lumen-ai-ds-thumbnail.webp";
import thumbnailSamsungDAG from "../assets/Samsung-thumbnail.webp";
import Reveal from "./Reveal";

// 2026 cards reveal one by one as each scrolls into view: a short, eased rise with a
// slight left/right stagger so cards on the same row don't move in lockstep. The
// wrapper is a flex box so each card still stretches to its row's height.
const CARD_REVEAL = { y: 32, duration: 0.6, ease: [0.22, 1, 0.36, 1] };
const CARD_STAGGER = [0.05, 0.17];
import Footer from "./Footer";
import TimelineProjectCard from "./TimelineProjectCard";

// Full-bleed square app icons are shrunk to sit inside the round badge like the other logos.
const appIconClass = "w-[14px] h-[14px] rounded-[3px]";

const TOOLS = {
  lovable: { name: "Lovable AI", logo: lovableLogo },
  react: { name: "React", logo: reactIcon },
  tailwind: { name: "Tailwind CSS", logo: tailwindLogo },
  supabase: { name: "Supabase", logo: supabaseLogo },
  figma: { name: "Figma", logo: figmaLogo },
  chatgpt: { name: "ChatGPT", logo: chatgptLogo },
  claude: { name: "Claude", logo: claudeLogo },
  typescript: { name: "TypeScript", logo: typescriptLogo },
  javascript: { name: "JavaScript", logo: javascriptLogo },
  css: { name: "CSS", logo: cssLogo },
  github: { name: "GitHub", logo: githubLogo },
  illustrator: { name: "Adobe Illustrator", logo: illustratorLogo, logoClassName: appIconClass },
  photoshop: { name: "Adobe Photoshop", logo: photoshopLogo, logoClassName: appIconClass },
};

const pickTools = (...keys) => keys.map((key) => ({ key, ...TOOLS[key] }));

const RecentProjects = () => {
  return (
    <>
      <div
        data-page-name="articles"
        x-data="{ pageName: $root.dataset.pageName, scrolledFromTop: false }"
        x-init="
          $store.page.name = pageName;
          window.addEventListener('scroll', () => {
            scrolledFromTop = window.scrollY > 180;
          });
        "
        x-bind:class="!scrolledFromTop ? 'opacity-0' : (window.innerWidth >= 768 ? 'opacity-50' : 'opacity-90')"
        className="fixed h-[74px] z-2 top-0 self-auto w-full bg-turquoise-500 opacity-0 transition-opacity duration-300 ease-in-out"
      ></div>

      <div className="body-wrapper h-full">
        <div className="subpage-body-container">
          <div className="sub-content-wrapper transition-all duration-300 ease-in-out">
            <div>
              <Link to="/" aria-label="Back to home" className="group sub-backhome-link cursor-pointer">
                <svg
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="w-5 h-5 fill-turquoise-600 group-hover:fill-turquoise-900"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5"
                  ></path>
                </svg>
              </Link>
            </div>

            <section className="flex h-full pl-[52px] min-[360px]:pl-[calc(10%+20px)] max-md:pr-[20px] md:pl-[60px] lg:pl-[calc(60px+8%)]">
              <ol className="h-full min-w-0 border-s border-turquoise-900/25">
                <li className="ml-6 sm:ml-10 md:ml-22 font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                  <Reveal>
                    <h1>
                      Recent <br />
                      <span className="opacity-60">Projects</span>
                    </h1>
                  </Reveal>
                </li>
                <li className="mb-8">
                  <div className="flex-start flex items-center pt-8">
                    <div className="-ms-[7px] me-0 h-[12px] w-[12px] rounded-full bg-turquoise-700/50 border-3 border-turquoise-300/50"></div>
                    <p className="flex mx-6 text-sm text-turquoise-900/70">
                      2027
                    </p>
                  </div>
                </li>
                <li className="mb-16">
                  <div className="flex-start flex flex-wrap sm:flex-nowrap items-start gap-y-4 pt-8">
                      <Reveal {...CARD_REVEAL} fullWidth={false} className="flex shrink-0 items-start">
                        <div className="-ms-[7px] me-0 mt-[5px] h-[12px] w-[12px] shrink-0 rounded-full bg-turquoise-700/75 border-3 border-turquoise-300/75"></div>
                        <p className="flex shrink-0 mx-6 text-sm text-turquoise-800">
                          2026
                        </p>
                      </Reveal>

                      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-6 max-sm:w-full max-sm:pl-6">
                        <Reveal {...CARD_REVEAL} delay={CARD_STAGGER[0]} fullWidth={false} className="flex">
                          <TimelineProjectCard
                            href="https://www.dropbox.com/scl/fo/isikk6my22lzqnw2tzxda/AEFtgbLjJAQuiSXxVpZ-Yb8?rlkey=u3enr6rybf70auoxoz5in5w35&st=wrhftls0&dl=0"
                            thumbnail={thumbnailSamsungDAG}
                            titleLines={["CRM - DAG - Usability Enhancement"]}
                            tools={pickTools("figma")}
                            date="Aug 2026"
                            idPrefix="2026-samsung"
                            thumbnailClassName="aspect-video object-cover"
                            arrowColorClass="text-turquoise-900 group-hover:text-white group-focus-visible:text-white"
                          />
                        </Reveal>
                        <Reveal {...CARD_REVEAL} delay={CARD_STAGGER[1]} fullWidth={false} className="flex">
                          <TimelineProjectCard
                            href="https://github.com/iuixd/Lumen-AI-DS"
                            thumbnail={thumbnailLumenAIDS}
                            titleLines={["Lumen AI Design System:", "AI-ready UI Components"]}
                            tools={pickTools("figma", "claude", "typescript", "javascript", "github")}
                            date="Jul 2026"
                            idPrefix="2026-c"
                            arrowColorClass="text-turquoise-900 group-hover:text-white group-focus-visible:text-white"
                          />
                        </Reveal>
                        <Reveal {...CARD_REVEAL} delay={CARD_STAGGER[0]} fullWidth={false} className="flex">
                          <TimelineProjectCard
                            href="https://www.figma.com/community/plugin/1654212030415795938/iuixd-styles-converter?q_id=6550b2b2-f334-415a-bbf8-1062847dfca6"
                            thumbnail={thumbnailiuixdDesignConverter}
                            titleLines={["Convert designs to Figma Styles & Variables"]}
                            tools={pickTools("figma", "chatgpt", "typescript", "css")}
                            date="Jun 2026"
                            idPrefix="2026-b"
                          />
                        </Reveal>
                        <Reveal {...CARD_REVEAL} delay={CARD_STAGGER[1]} fullWidth={false} className="flex">
                          <TimelineProjectCard
                            href="https://chatgpt.com/g/g-6a1d86d7cd6c8191b31aab1208a9f622-iuixd-copilot"
                            thumbnail={thumbnailiuixdCopilot}
                            titleLines={["iuixd Copilot: UX Research Assistant"]}
                            tools={pickTools("chatgpt")}
                            date="May 2026"
                            idPrefix="2026-a"
                          />
                        </Reveal>
                        <Reveal {...CARD_REVEAL} delay={CARD_STAGGER[0]} fullWidth={false} className="flex">
                          <TimelineProjectCard
                            href="https://www.dropbox.com/scl/fo/kqtbm9ext1cjr7t7fe1uo/AFRfk4eUhw8QcH63ArBYGvI?rlkey=tp2atlba12175lsidscobjj5d&st=99gd43zg&dl=0"
                            thumbnail={thumbnailBayadaPayroll}
                            titleLines={["Payroll Automation QC App"]}
                            tools={pickTools("figma")}
                            date="May 2026"
                            idPrefix="2026-bayada"
                            thumbnailClassName="aspect-video object-cover"
                            arrowColorClass="text-turquoise-900 group-hover:text-white group-focus-visible:text-white"
                          />
                        </Reveal>
                        <Reveal {...CARD_REVEAL} delay={CARD_STAGGER[1]} fullWidth={false} className="flex">
                          <TimelineProjectCard
                            href="https://www.dropbox.com/scl/fo/ln4wqpyqjep0ypuizyhw6/AI6g0BXKZzKWbY1MKDJG3_k?rlkey=c19z1ptx0rkbjcctcywujqpxx&st=t5j810w2&dl=0"
                            thumbnail={thumbnailDacor}
                            titleLines={["Luxury Digital Experience Transformation"]}
                            tools={pickTools("figma")}
                            date="Mar 2026"
                            idPrefix="2026-dacor"
                            thumbnailClassName="aspect-video object-cover"
                          />
                        </Reveal>
                        <Reveal {...CARD_REVEAL} delay={CARD_STAGGER[0]} fullWidth={false} className="flex">
                          <TimelineProjectCard
                            href="https://www.dropbox.com/scl/fi/6a0wtndeetlnmtxmifxe7/Eucloid-Marketing-Design-Deliverables.pdf?rlkey=zxymsglg9rolrxnhhsqzuh2kc&st=q567f6li&dl=0"
                            thumbnail={thumbnailEucloidMarketing}
                            titleLines={["Marketing & Brand Communication"]}
                            tools={pickTools("figma", "illustrator", "photoshop")}
                            date="Feb 2026"
                            idPrefix="2026-eucloid"
                            thumbnailClassName="aspect-video object-cover"
                            arrowColorClass="text-turquoise-900 group-hover:text-white group-focus-visible:text-white"
                          />
                        </Reveal>
                      </div>
                  </div>
                </li>
                <li className="mb-16">
                  <Reveal>
                    <div className="flex-start flex flex-wrap items-center gap-y-4 pt-8">
                      <div className="-ms-[7px] me-0 h-[14px] w-[14px] rounded-full bg-turquoise-700/75 border-3 border-turquoise-300/75"></div>
                      <p className="flex mx-6 text-sm text-turquoise-800">
                        2025
                      </p>

                      <div className="max-sm:w-full max-sm:pl-6">
                      <TimelineProjectCard
                        href="https://leakshield.lovable.app/"
                        thumbnail={thumbnailLeakShield}
                        titleLines={["High-performing UX for a", "Control Center & Field App"]}
                        tools={pickTools("lovable", "react", "tailwind", "supabase")}
                        date="Jul 2025"
                        idPrefix="2025"
                      />
                      </div>
                    </div>
                  </Reveal>
                </li>
              </ol>
            </section>
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default RecentProjects;
