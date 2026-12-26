
"use client";

import Link from "next/link";
import { questionBanks } from "@/data/question-bank/index";

/* =================================
   QUESTION BANK VOLUMES
================================= */

const questionBankVolumes = [
  {
    key: "retina",
    title: "Retina",
    icon: "/question-bank/retina-cover.png",
    href: "/question-bank/retina-anatomy",

    chapters: [
      "retina-anatomy",
      "retina-trauma",
      "retina-rd",
    ],
  },
];

/* =================================
   FEATURE ICONS
================================= */

function FeatureIcon({
  type,
}: {
  type: "book" | "check" | "navigation";
}) {
  const commonProps = {
    width: 23,
    height: 23,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#12444b",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (type === "book") {
    return (
      <svg {...commonProps}>
        <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11a3 3 0 0 1 3 3v15a3 3 0 0 0-3-3H5.5A2.5 2.5 0 0 0 3 20.5z" />
        <path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H17a3 3 0 0 0-3 3v15a3 3 0 0 1 3-3h1.5a2.5 2.5 0 0 1 2.5 2.5z" />
        <path d="M7 8h2.5" />
        <path d="M7 11h2.5" />
      </svg>
    );
  }

  if (type === "check") {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16.5 9" />
        <path d="M8 3.8 9.5 2.7" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 8h8" />
      <path d="M8 12h8" />
      <path d="M8 16h4" />
      <path d="m5.5 8 .5.5 1-1" />
      <path d="m5.5 12 .5.5 1-1" />
    </svg>
  );
}

/* =================================
   MAIN COMPONENT
================================= */

export default function QuestionBankList() {
  return (
    <div className="questionBankVolumeList">
      {questionBankVolumes.map((volume) => {
        const questionCount = volume.chapters.reduce(
          (total, chapterSlug) => {
            return total + (questionBanks[chapterSlug]?.length ?? 0);
          },
          0
        );

        return (
          <Link
            key={volume.key}
            href={volume.href}
            className="questionBankVolumeLink"
          >
            <article className="questionBankVolumeCard">

              {/* BACK PAPERS */}

              <div className="questionBankVolumeBackPaper1" />
              <div className="questionBankVolumeBackPaper2" />

              {/* MAIN PAPER */}

              <div className="questionBankVolumePaper">

                {/* COVER */}

                <div className="questionBankVolumeCover">

                  <div className="questionBankVolumeCoverTop">
                    <span>VISOSAGE</span>
                    <span>QUESTION BANK</span>
                  </div>

                  <div className="questionBankVolumeCoverMain">

                    <div className="questionBankVolumeImageWrap">
                      <img
                        src={volume.icon}
                        alt=""
                        draggable={false}
                        className="questionBankVolumeImage"
                      />
                    </div>

                    <div className="questionBankVolumeCoverTitle">
                      <div className="questionBankVolumeEyebrow">
                        AAO BCSC
                      </div>

                      <h2>{volume.title}</h2>

                      <div className="questionBankVolumeTitleLine" />
                    </div>

                  </div>

                  <div className="questionBankVolumeMeta">
                    <span>
                      {volume.chapters.length} CHAPTERS
                    </span>

                    <span className="questionBankVolumeMetaDivider">
                      ·
                    </span>

                    <span>
                      {questionCount} QUESTIONS
                    </span>
                  </div>

                </div>

                {/* DESCRIPTION */}

                <div className="questionBankVolumeBody">

                  <p className="questionBankVolumeIntro">
                    A dedicated question bank for ophthalmology
                    board preparation and structured self-assessment.
                  </p>

                  {/* FEATURES */}

                  <div className="questionBankVolumeFeatures">

                    <div className="questionBankVolumeFeature">

                      <div className="questionBankVolumeFeatureIcon">
                        <FeatureIcon type="book" />
                      </div>

                      <div className="questionBankVolumeFeatureContent">
                        <h3>
                          Original MCQs + BCSC Questions
                        </h3>

                        <p>
                          Author-written multiple-choice questions
                          alongside selected end-of-chapter questions
                          from the AAO BCSC.
                        </p>
                      </div>

                    </div>

                    <div className="questionBankVolumeFeature">

                      <div className="questionBankVolumeFeatureIcon">
                        <FeatureIcon type="check" />
                      </div>

                      <div className="questionBankVolumeFeatureContent">
                        <h3>
                          Detailed Answer Explanations
                        </h3>

                        <p>
                          Comprehensive explanations covering
                          all answer choices, including why
                          each option is correct or incorrect.
                        </p>
                      </div>

                    </div>

                    <div className="questionBankVolumeFeature">

                      <div className="questionBankVolumeFeatureIcon">
                        <FeatureIcon type="navigation" />
                      </div>

                      <div className="questionBankVolumeFeatureContent">
                        <h3>
                          Question Navigation & Review
                        </h3>

                        <p>
                          Navigate freely between questions
                          and review your correct and incorrect
                          answers using the question navigator.
                        </p>
                      </div>

                    </div>

                  </div>

                  {/* NOTE */}

                  <div className="questionBankVolumeNote">
                    <span className="questionBankVolumeNoteSymbol">
                      i
                    </span>

                    <p>
                      The question bank is being expanded.
                      Additional questions will be added progressively.
                    </p>
                  </div>

                  {/* FOOTER */}

                  <div className="questionBankVolumeFooter">
                    <span>Explore Question Bank</span>

                    <span className="questionBankVolumeArrow">
                      →
                    </span>
                  </div>

                </div>
              </div>
            </article>
          </Link>
        );
      })}

      {/* VOLUME STYLES */}

      <style jsx>{`
        /* LIST */

        .questionBankVolumeList {
          display: grid;
          grid-template-columns: repeat(
            auto-fit,
            minmax(min(100%, 380px), 1fr)
          );
          align-items: start;
          justify-content: start;
          gap: 28px;
          width: 100%;
        }

        .questionBankVolumeLink {
          display: block;
          width: 100%;
          color: inherit;
          text-decoration: none;
          outline-offset: 5px;
        }

        .questionBankVolumeCard {
          position: relative;
          width: 100%;
          max-width: clamp(380px, 42vw, 500px);
          box-sizing: border-box;
          padding: 7px 5px 9px;
          transition: transform 0.22s ease;
        }

        .questionBankVolumeLink:hover
        .questionBankVolumeCard {
          transform: translateY(-4px);
        }

        /* BACK PAPERS */

        .questionBankVolumeBackPaper1 {
          position: absolute;
          inset: 12px 12px 3px;
          z-index: 0;
          background: #12444b;
          border-radius: 12px;
          transform: rotate(-1.3deg);
        }

        .questionBankVolumeBackPaper2 {
          position: absolute;
          inset: 7px 8px 6px;
          z-index: 1;
          background: #cbdedb;
          border-radius: 12px;
          transform: rotate(1deg);
        }

        /* MAIN PAPER */

        .questionBankVolumePaper {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          width: 100%;
          min-height: 550px;
          overflow: hidden;
          background: #fff;
          border: 1px solid #e6eceb;
          border-radius: 12px;
          box-shadow: 0 5px 18px rgba(0, 0, 0, 0.07);
        }

        /* COVER */

        .questionBankVolumeCover {
          position: relative;
          display: flex;
          flex-direction: column;
          padding: 20px 21px 17px;
          background: #eaf2f1;
          border-bottom: 1px solid #dfeae8;
          overflow: hidden;
        }

        .questionBankVolumeCover::before {
          content: "";
          position: absolute;
          width: 210px;
          height: 210px;
          right: -85px;
          top: 20px;
          border: 1px solid rgba(18, 68, 75, 0.08);
          border-radius: 50%;
          box-shadow:
            0 0 0 18px rgba(18, 68, 75, 0.025),
            0 0 0 38px rgba(18, 68, 75, 0.02);
          pointer-events: none;
        }

        .questionBankVolumeCoverTop {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          color: #6b8280;
          font-size: 9px;
          font-weight: 750;
          letter-spacing: 1.4px;
        }

        .questionBankVolumeCoverMain {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 19px;
          margin: 25px 0 23px;
        }

        /* IMAGE FRAME */

        .questionBankVolumeImageWrap {
          position: relative;
          flex: 0 0 clamp(100px, 10vw, 132px);
          width: clamp(100px, 10vw, 132px);
          min-height: clamp(100px, 10vw, 132px);

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 4px;
          box-sizing: border-box;
          overflow: hidden;

          border-radius: 16px;
          background: #eaf2f1;
          border: 1px solid rgba(18, 68, 75, 0.1);
          box-shadow: 0 5px 15px rgba(18, 68, 75, 0.09);
        }

        /* IMAGE - PRESERVE ORIGINAL ASPECT RATIO */

        .questionBankVolumeImage {
          display: block;
          width: auto;
          height: auto;
          max-width: 100%;
          max-height: 132px;
          object-fit: contain;
          object-position: center;
          border-radius: 12px;
        }

        .questionBankVolumeCoverTitle {
          min-width: 0;
          flex: 1;
        }

        .questionBankVolumeEyebrow {
          margin-bottom: 8px;
          color: #6f8582;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .questionBankVolumeCoverTitle h2 {
          margin: 0;
          color: #12444b;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 34px;
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: -0.8px;
        }

        .questionBankVolumeTitleLine {
          width: 35px;
          height: 3px;
          margin-top: 13px;
          border-radius: 99px;
          background: #12444b;
        }

        .questionBankVolumeMeta {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 9px;
          padding-top: 14px;
          border-top: 1px solid rgba(18, 68, 75, 0.12);
          color: #597572;
          font-size: 9px;
          font-weight: 750;
          letter-spacing: 1px;
        }

        .questionBankVolumeMetaDivider {
          color: #9aafac;
        }

        /* BODY */

        .questionBankVolumeBody {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 19px 21px 17px;
        }

        .questionBankVolumeIntro {
          margin: 0 0 17px;
          color: #3e5553;
          font-size: 12.5px;
          font-weight: 550;
          line-height: 1.75;
        }

        /* FEATURES */

        .questionBankVolumeFeatures {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .questionBankVolumeFeature {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          min-width: 0;
        }

        .questionBankVolumeFeatureIcon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 37px;
          width: 37px;
          height: 37px;
          border: 1px solid #dce9e8;
          border-radius: 10px;
          background: #f0f6f5;
        }

        .questionBankVolumeFeatureContent {
          flex: 1;
          min-width: 0;
        }

        .questionBankVolumeFeatureContent h3 {
          margin: 0 0 4px;
          color: #12444b;
          font-size: 11.5px;
          font-weight: 750;
          line-height: 1.5;
        }

        .questionBankVolumeFeatureContent p {
          margin: 0;
          color: #71807e;
          font-size: 10.5px;
          line-height: 1.65;
        }

        /* NOTE */

        .questionBankVolumeNote {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin-top: 19px;
          padding: 11px 12px;
          border-radius: 8px;
          background: #f5f7f6;
        }

        .questionBankVolumeNoteSymbol {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 17px;
          width: 17px;
          height: 17px;
          margin-top: 1px;
          border: 1px solid #9aafac;
          border-radius: 50%;
          color: #597572;
          font-family: Georgia, serif;
          font-size: 11px;
          font-weight: 700;
          font-style: italic;
        }

        .questionBankVolumeNote p {
          margin: 0;
          color: #768481;
          font-size: 10px;
          line-height: 1.65;
        }

        /* FOOTER */

        .questionBankVolumeFooter {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding-top: 16px;
          color: #12444b;
          font-size: 11px;
          font-weight: 750;
          letter-spacing: 0.2px;
        }

        .questionBankVolumeArrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: #12444b;
          color: #fff;
          font-size: 17px;
          transition: transform 0.2s ease;
        }

        .questionBankVolumeLink:hover
        .questionBankVolumeArrow {
          transform: translateX(3px);
        }

        /* MOBILE */

        @media (max-width: 767px) {
          .questionBankVolumeList {
            grid-template-columns: minmax(0, 1fr);
            width: 100%;
            max-width: 460px;
            margin: 0 auto;
            gap: 23px;
          }

          .questionBankVolumeCard {
            width: 100%;
            max-width: none;
            margin: 0 auto;
          }

          .questionBankVolumePaper {
            min-height: 0;
          }

          .questionBankVolumeCover {
            padding: 19px 18px 15px;
          }

          .questionBankVolumeCoverMain {
            gap: 15px;
            margin: 22px 0 20px;
          }

          .questionBankVolumeImageWrap {
            flex-basis: 100px;
            width: 100px;
            min-height: 100px;
          }

          .questionBankVolumeImage {
            max-height: 120px;
          }

          .questionBankVolumeCoverTitle h2 {
            font-size: 31px;
          }

          .questionBankVolumeBody {
            padding: 18px 18px 16px;
          }

          .questionBankVolumeIntro {
            font-size: 12px;
          }

          .questionBankVolumeFeatureContent h3 {
            font-size: 11.5px;
          }

          .questionBankVolumeFeatureContent p {
            font-size: 10.5px;
          }
        }
      `}</style>
    </div>
  );
}
