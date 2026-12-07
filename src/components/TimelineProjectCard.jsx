import React from "react";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

const TimelineProjectCard = ({ href, thumbnail, titleLines, tools, date, idPrefix, arrowColorClass = "text-white", thumbnailClassName = "" }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative group flex flex-col w-[min(85vw,350px)] items-center rounded-[24px] overflow-hidden bg-turquoise-600 shadow-turquoise-900/10
      shadow-l hover:shadow-xl hover:scale-101 focus-visible:shadow-xl focus-visible:scale-101 transition-all duration-300 motion-reduce:transition-none"
    >
      {/* Decorative: the card title below already names the project, so the link isn't read twice. */}
      <img
        className={`w-full z-0 group-hover:scale-110 group-focus-visible:scale-110 transition-transform duration-300 motion-reduce:transition-none ${thumbnailClassName}`}
        src={thumbnail}
        alt=""
        width="640"
        height="360"
        loading="lazy"
      />

      <span
        aria-hidden="true"
        className={`absolute flex justify-center items-center w-12 h-12 top-[16px] right-[24px]
        group-hover:motion-preset-fade-lg
        group-hover:-translate-y-4 group-hover:translate-x-6 group-focus-visible:-translate-y-4 group-focus-visible:translate-x-6
        transition-all duration-300 motion-reduce:transition-none
        rounded-full bg-transparent group-hover:bg-violet-300/50 group-focus-visible:bg-violet-300/50 -rotate-45 ${arrowColorClass}`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </span>

      <div className="flex flex-col flex-1 z-2 justify-between items-center w-full px-4 py-4 pb-0 text-[11px] text-white/70 bg-turquoise-600">
        <div className="flex flex-col pb-4 w-full leading-normal">
          <h2 className="text-[21px] font-semibold leading-7 tracking-wider text-white/90">
            {titleLines.map((line, index) => (
              <React.Fragment key={line}>
                {index > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </h2>
        </div>
        <div className="flex flex-row justify-between items-center w-full pb-4">
          <div className="flex flex-row justify-start gap-2 w-fit">
            {tools.map((tool) => {
              const tooltipId = `${idPrefix}-${tool.key}`;
              return (
                <React.Fragment key={tooltipId}>
                  <div
                    data-tooltip-id={tooltipId}
                    data-tooltip-content={tool.name}
                    className="w-6 h-6 rounded-full bg-turquoise-800 flex justify-center items-center cursor-pointer overflow-hidden"
                  >
                    <img src={tool.logo} alt={tool.name} width="24" height="24" loading="lazy" className={tool.logoClassName} />
                  </div>
                  <Tooltip
                    id={tooltipId}
                    place="top"
                    className="!text-xs !px-2 !py-[4px] !rounded !bg-black !text-white"
                  />
                </React.Fragment>
              );
            })}
          </div>
          <span className="w-fit text-xs font-light tracking-wide text-turquoise-200">{date}</span>
        </div>
      </div>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
};

export default TimelineProjectCard;
