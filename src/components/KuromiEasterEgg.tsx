"use client";

import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";

type Stage = "idle" | "drawing" | "fill" | "final";

const KUROMI_COLOR_SRC = "/kuromi-birthday.jpg";
const KUROMI_SKETCH_SRC = "/kuromi-birthday-sketch.png";
const BIRTHDAY_BGM_SRC = "/kuromi-birthday-bgm.mp3";

export const KuromiEasterEgg: React.FC = () => {
     const [isOpen, setIsOpen] = useState(false);
     const [stage, setStage] = useState<Stage>("idle");
     const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
     const audioRef = useRef<HTMLAudioElement>(null);

     const clearAllTimers = useCallback(() => {
          for (const timer of timers.current) {
               clearTimeout(timer);
          }
          timers.current = [];
     }, []);

     const stopBgm = useCallback(() => {
          const audio = audioRef.current;

          if (!audio) {
               return;
          }

          audio.pause();
          audio.currentTime = 0;
     }, []);

     const handleClose = useCallback(() => {
          clearAllTimers();
          stopBgm();
          setIsOpen(false);
          setStage("idle");
     }, [clearAllTimers, stopBgm]);

     const handleOpen = useCallback(() => {
          const audio = audioRef.current;

          clearAllTimers();
          setIsOpen(true);
          setStage("drawing");

          if (audio) {
               audio.volume = 0.38;
               audio.currentTime = 0;
               audio.play().catch(() => {
                    // Playback can fail if the file is missing or the browser blocks audio.
               });
          }

          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
               setStage("final");
               return;
          }

          const fillTimer = setTimeout(() => setStage("fill"), 8200);
          const finalTimer = setTimeout(() => setStage("final"), 10200);
          timers.current = [fillTimer, finalTimer];
     }, [clearAllTimers]);

     useEffect(() => {
          return () => clearAllTimers();
     }, [clearAllTimers]);

     return (
          <div className="kuromi-easter-egg-root my-24 flex justify-center px-5">
               <audio ref={audioRef} src={BIRTHDAY_BGM_SRC} preload="auto">
                    <track
                         kind="captions"
                         src="/birthday-bgm.vtt"
                         srcLang="zh"
                         label="背景音乐说明"
                    />
               </audio>

               {!isOpen && (
                    <button
                         onClick={handleOpen}
                         className="secret-note-card group relative w-[min(90vw,500px)] overflow-hidden rounded-[8px] border border-[#ead4d1] bg-[#fffaf3]/62 px-7 py-6 text-left shadow-[0_16px_42px_rgba(82,65,48,0.07)] backdrop-blur-sm transition duration-500 ease-out hover:-translate-y-1 hover:border-[#dfb9bd] hover:bg-[#fffaf3]/78 hover:shadow-[0_20px_52px_rgba(82,65,48,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d8bdcf]/70"
                         type="button"
                         aria-label="打开彩蛋"
                    >
                         <span className="secret-note-line secret-note-line-top" />
                         <span className="secret-note-line secret-note-line-bottom" />
                         <span className="secret-note-index" aria-hidden="true">
                              06 / 18
                         </span>
                         <svg
                              className="secret-note-mark"
                              viewBox="0 0 360 150"
                              aria-hidden="true"
                         >
                              <path
                                   d="M39 36l5-10 5 10 10 5-10 5-5 10-5-10-10-5z"
                                   className="secret-mark-line"
                              />
                              <path
                                   d="M260 34c13 4 25 15 29 29-16-4-27-15-29-29z"
                                   className="secret-mark-line"
                              />
                              <path
                                   d="M74 112c15-13 36-14 52 0M89 100c4-12 19-14 25-2"
                                   className="secret-mark-line"
                              />
                              <path
                                   d="M206 94c0-14 11-25 25-25h25c14 0 25 11 25 25v17h-75z"
                                   className="secret-mark-line"
                              />
                         </svg>

                         <span className="relative z-10 block text-[10px] uppercase tracking-[0.28em] text-[#aa918b]">
                              SECRET FILE / 06.18
                         </span>
                         <span className="relative z-10 mt-4 block text-[17px] leading-7 tracking-[0.02em] text-[#51443c]">
                              还有一个小小的彩蛋，藏在这里。
                         </span>
                         <span className="relative z-10 mt-2 block text-[12px] tracking-[0.03em] text-[#9b8a7d]">
                              Tap to draw a little birthday wish.
                         </span>
                         <span className="relative z-10 mt-5 inline-flex items-center gap-2 border-b border-[#e1bdc3] pb-1 text-[12px] tracking-[0.08em] text-[#7a665d] transition group-hover:border-[#cfa2ad] group-hover:text-[#4d4037]">
                              打开彩蛋
                              <span
                                   className="text-[#b59abe]"
                                   aria-hidden="true"
                              >
                                   →
                              </span>
                         </span>
                    </button>
               )}

               {isOpen && (
                    <div
                         className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden p-4 bg-[#060409]/90 backdrop-blur-xl transition-opacity duration-1000 ease-in-out"
                         role="dialog"
                         aria-modal="true"
                         aria-label="Kuromi birthday easter egg"
                         onKeyDown={(event) => {
                              if (event.key === "Escape") {
                                   handleClose();
                              }
                         }}
                         tabIndex={-1}
                    >
                         <button
                              className="absolute inset-0 cursor-default"
                              onClick={handleClose}
                              onPointerUp={handleClose}
                              onTouchEnd={handleClose}
                              type="button"
                              aria-label="Close Kuromi birthday easter egg"
                         />

                         <div
                              className="relative z-10 w-full max-w-[440px] aspect-square flex flex-col items-center justify-center"
                              data-stage={stage}
                         >
                              <div className="kuromi-paper-stage relative w-[92%] h-[92%] overflow-hidden rounded-[22px]">
                                   <svg
                                        className="kuromi-drawing-canvas absolute inset-0 h-full w-full"
                                        viewBox="0 0 1024 1024"
                                        aria-hidden="true"
                                   >
                                        <defs>
                                             <mask
                                                  id="kuromi-stroke-mask"
                                                  x="0"
                                                  y="0"
                                                  width="1024"
                                                  height="1024"
                                                  maskUnits="userSpaceOnUse"
                                             >
                                                  <rect
                                                       width="1024"
                                                       height="1024"
                                                       fill="black"
                                                  />
                                                  <g className="mask-ink">
                                                       <path
                                                            className="mask-stroke draw-01"
                                                            pathLength={1}
                                                            d="M132 54C154 34 183 39 201 60C216 78 213 103 198 121M136 111C143 202 153 292 186 365C207 408 262 421 316 405"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-02"
                                                            pathLength={1}
                                                            d="M893 44C918 28 950 36 964 63C976 88 965 114 944 126M907 111C899 203 889 292 856 365C835 408 780 421 725 405"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-03"
                                                            pathLength={1}
                                                            d="M196 76C302 112 401 171 513 214C624 171 723 112 829 76M230 486C244 292 370 208 512 208C654 208 780 292 794 486C780 647 663 730 512 730C361 730 244 647 230 486Z"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-04"
                                                            pathLength={1}
                                                            d="M230 275C250 233 310 236 357 283C320 332 260 337 230 275ZM354 183C407 143 474 168 488 243C431 277 374 256 354 183ZM244 330C285 349 326 344 365 312M386 210C423 224 452 245 474 275"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-05"
                                                            pathLength={1}
                                                            d="M318 426C370 365 447 343 512 402C577 343 654 365 706 426C750 511 698 633 512 633C326 633 274 511 318 426Z"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-06"
                                                            pathLength={1}
                                                            d="M463 298C463 251 495 221 535 221C575 221 607 251 607 298C607 335 584 363 551 372L550 404H518L517 372C486 363 463 335 463 298Z"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-07"
                                                            pathLength={1}
                                                            d="M358 488C386 460 427 475 433 520C419 574 368 575 348 529C343 513 345 499 358 488ZM631 524C656 484 705 482 729 516M365 596C392 570 432 570 459 600M566 600C593 570 633 570 660 596M489 592C501 612 524 612 536 592"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-08"
                                                            pathLength={1}
                                                            d="M120 400C92 392 65 409 58 438C51 475 78 506 117 507C152 507 174 483 166 451C160 426 144 407 120 400M904 400C932 392 959 409 966 438C973 475 946 506 907 507C872 507 850 483 858 451C864 426 880 407 904 400"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-09"
                                                            pathLength={1}
                                                            d="M198 666C164 639 115 646 96 688C75 735 113 785 175 786C228 786 256 750 241 704C232 680 217 670 198 666ZM826 666C860 639 909 646 928 688C949 735 911 785 849 786C796 786 768 750 783 704C792 680 807 670 826 666"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-10"
                                                            pathLength={1}
                                                            d="M278 634C315 577 389 575 445 612C489 585 535 585 579 612C635 575 709 577 746 634C770 681 742 747 646 765H378C282 747 254 681 278 634Z"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-11"
                                                            pathLength={1}
                                                            d="M281 632C306 600 337 600 363 633C389 600 421 600 447 633C473 600 505 600 531 633C557 600 589 600 615 633C641 600 673 600 699 633M310 702C338 727 689 727 717 702M429 641V564M514 641V552M599 641V564"
                                                       />
                                                       <path
                                                            className="mask-stroke draw-12"
                                                            pathLength={1}
                                                            d="M445 712C474 677 550 677 579 712C561 759 463 759 445 712ZM365 730C370 742 386 742 391 730M633 730C638 742 654 742 659 730M227 835C241 801 290 802 303 836M724 836C737 802 786 801 800 835M188 794C191 773 218 773 221 794M841 794C844 773 871 773 874 794"
                                                       />
                                                  </g>
                                             </mask>
                                        </defs>

                                        <rect
                                             className="paper-base"
                                             width="1024"
                                             height="1024"
                                        />
                                        <image
                                             className="sketch-drawn"
                                             href={KUROMI_SKETCH_SRC}
                                             width="1024"
                                             height="1024"
                                             preserveAspectRatio="xMidYMid slice"
                                             mask="url(#kuromi-stroke-mask)"
                                        />
                                        <g className="live-ink">
                                             <path
                                                  className="pen-stroke draw-01"
                                                  pathLength={1}
                                                  d="M132 54C154 34 183 39 201 60C216 78 213 103 198 121M136 111C143 202 153 292 186 365C207 408 262 421 316 405"
                                             />
                                             <path
                                                  className="pen-stroke draw-02"
                                                  pathLength={1}
                                                  d="M893 44C918 28 950 36 964 63C976 88 965 114 944 126M907 111C899 203 889 292 856 365C835 408 780 421 725 405"
                                             />
                                             <path
                                                  className="pen-stroke draw-03"
                                                  pathLength={1}
                                                  d="M196 76C302 112 401 171 513 214C624 171 723 112 829 76M230 486C244 292 370 208 512 208C654 208 780 292 794 486C780 647 663 730 512 730C361 730 244 647 230 486Z"
                                             />
                                             <path
                                                  className="pen-stroke draw-04"
                                                  pathLength={1}
                                                  d="M230 275C250 233 310 236 357 283C320 332 260 337 230 275ZM354 183C407 143 474 168 488 243C431 277 374 256 354 183ZM244 330C285 349 326 344 365 312M386 210C423 224 452 245 474 275"
                                             />
                                             <path
                                                  className="pen-stroke draw-05"
                                                  pathLength={1}
                                                  d="M318 426C370 365 447 343 512 402C577 343 654 365 706 426C750 511 698 633 512 633C326 633 274 511 318 426Z"
                                             />
                                             <path
                                                  className="pen-stroke draw-06"
                                                  pathLength={1}
                                                  d="M463 298C463 251 495 221 535 221C575 221 607 251 607 298C607 335 584 363 551 372L550 404H518L517 372C486 363 463 335 463 298Z"
                                             />
                                             <path
                                                  className="pen-stroke draw-07"
                                                  pathLength={1}
                                                  d="M358 488C386 460 427 475 433 520C419 574 368 575 348 529C343 513 345 499 358 488ZM631 524C656 484 705 482 729 516M365 596C392 570 432 570 459 600M566 600C593 570 633 570 660 596M489 592C501 612 524 612 536 592"
                                             />
                                             <path
                                                  className="pen-stroke draw-08"
                                                  pathLength={1}
                                                  d="M120 400C92 392 65 409 58 438C51 475 78 506 117 507C152 507 174 483 166 451C160 426 144 407 120 400M904 400C932 392 959 409 966 438C973 475 946 506 907 507C872 507 850 483 858 451C864 426 880 407 904 400"
                                             />
                                             <path
                                                  className="pen-stroke draw-09"
                                                  pathLength={1}
                                                  d="M198 666C164 639 115 646 96 688C75 735 113 785 175 786C228 786 256 750 241 704C232 680 217 670 198 666ZM826 666C860 639 909 646 928 688C949 735 911 785 849 786C796 786 768 750 783 704C792 680 807 670 826 666"
                                             />
                                             <path
                                                  className="pen-stroke draw-10"
                                                  pathLength={1}
                                                  d="M278 634C315 577 389 575 445 612C489 585 535 585 579 612C635 575 709 577 746 634C770 681 742 747 646 765H378C282 747 254 681 278 634Z"
                                             />
                                             <path
                                                  className="pen-stroke draw-11"
                                                  pathLength={1}
                                                  d="M281 632C306 600 337 600 363 633C389 600 421 600 447 633C473 600 505 600 531 633C557 600 589 600 615 633C641 600 673 600 699 633M310 702C338 727 689 727 717 702M429 641V564M514 641V552M599 641V564"
                                             />
                                             <path
                                                  className="pen-stroke draw-12"
                                                  pathLength={1}
                                                  d="M445 712C474 677 550 677 579 712C561 759 463 759 445 712ZM365 730C370 742 386 742 391 730M633 730C638 742 654 742 659 730M227 835C241 801 290 802 303 836M724 836C737 802 786 801 800 835M188 794C191 773 218 773 221 794M841 794C844 773 871 773 874 794"
                                             />
                                        </g>
                                        <image
                                             className="color-drawn"
                                             href={KUROMI_COLOR_SRC}
                                             width="1024"
                                             height="1024"
                                             preserveAspectRatio="xMidYMid slice"
                                        />
                                   </svg>

                                   <div
                                        className="pencil-tip pointer-events-none"
                                        aria-hidden="true"
                                   >
                                        <span className="pencil-core" />
                                        <span className="pencil-glow" />
                                   </div>

                                   <div
                                        className={`absolute bottom-4 left-0 right-0 text-center flex flex-col items-center transition-all duration-1000 ${
                                             stage === "final"
                                                  ? "opacity-90 translate-y-0"
                                                  : "opacity-0 translate-y-3"
                                        }`}
                                   >
                                        <h2
                                             className="text-[#2b2134] text-lg tracking-[0.18em] font-light uppercase m-0"
                                             style={{
                                                  fontFamily:
                                                       "'Playfair Display', 'Didot', serif",
                                             }}
                                        >
                                             Happy Birthday
                                        </h2>
                                        <p className="text-[#8b7897] text-[9px] tracking-[0.34em] uppercase mt-1">
                                             my little mischief
                                        </p>
                                   </div>

                                   {stage === "final" && (
                                        <div className="absolute inset-0 pointer-events-none animate-[fadeIn_1.5s_ease_forwards]">
                                             <div className="absolute top-10 left-6 w-3 h-3 bg-yellow-200/45 rounded-full blur-sm animate-ping" />
                                             <div className="absolute bottom-24 right-5 w-2 h-2 bg-purple-300/55 rounded-full blur-[1px] animate-pulse" />
                                             <div className="absolute top-20 right-9 w-2 h-2 bg-pink-300/55 rounded-full blur-[1px] animate-pulse" />
                                        </div>
                                   )}
                              </div>

                              {stage === "final" && (
                                   <div className="absolute bottom-[-64px] flex space-x-12 opacity-0 animate-[fadeIn_1s_ease_0.5s_forwards]">
                                        <button
                                             onClick={handleOpen}
                                             className="text-[9px] uppercase tracking-[0.25em] text-neutral-500 hover:text-neutral-200 transition-colors duration-300"
                                             type="button"
                                        >
                                             Replay
                                        </button>
                                        <button
                                             onClick={handleClose}
                                             className="text-[9px] uppercase tracking-[0.25em] text-neutral-500 hover:text-neutral-200 transition-colors duration-300"
                                             type="button"
                                        >
                                             Close
                                        </button>
                                   </div>
                              )}
                         </div>
                    </div>
               )}

               <style>{`
                    .secret-note-card {
                         min-height: 176px;
                    }

                    .secret-note-card::before {
                         content: "";
                         position: absolute;
                         inset: 10px;
                         border: 1px solid rgba(214, 186, 179, 0.24);
                         pointer-events: none;
                    }

                    .secret-note-card::after {
                         content: "";
                         position: absolute;
                         right: 0;
                         top: 0;
                         border-left: 18px solid transparent;
                         border-bottom: 18px solid rgba(232, 205, 203, 0.52);
                         opacity: 0.9;
                    }

                    .secret-note-line {
                         position: absolute;
                         left: 22px;
                         right: 22px;
                         height: 1px;
                         border-top: 1px dashed rgba(158, 132, 121, 0.18);
                    }

                    .secret-note-line-top {
                         top: 20px;
                    }

                    .secret-note-line-bottom {
                         bottom: 20px;
                    }

                    .secret-note-index {
                         position: absolute;
                         right: 24px;
                         top: 24px;
                         z-index: 2;
                         color: rgba(160, 132, 125, 0.46);
                         font-family: "Playfair Display", Didot, serif;
                         font-size: 22px;
                         line-height: 1;
                         letter-spacing: 0.08em;
                    }

                    .secret-note-mark {
                         position: absolute;
                         inset: 22px 24px;
                         z-index: 0;
                         width: calc(100% - 48px);
                         height: calc(100% - 44px);
                         opacity: 0.42;
                    }

                    .secret-mark-line {
                         fill: none;
                         stroke: rgba(174, 144, 138, 0.22);
                         stroke-width: 1.15;
                         stroke-linecap: round;
                         stroke-linejoin: round;
                         stroke-dasharray: 4 8;
                    }

                    .kuromi-paper-stage {
                         background:
                              radial-gradient(circle at 50% 40%, rgba(255, 250, 242, 0.98), rgba(244, 238, 228, 0.95)),
                              #f5f0e7;
                         box-shadow:
                              0 24px 80px rgba(0, 0, 0, 0.35),
                              0 0 0 1px rgba(255, 255, 255, 0.08);
                    }

                    .kuromi-drawing-canvas {
                         display: block;
                    }

                    .paper-base {
                         fill: #f5f0e7;
                    }

                    .sketch-drawn {
                         opacity: 0;
                         filter: contrast(1.08) saturate(0.82);
                         transition:
                              opacity 0.55s ease,
                              filter 1.35s cubic-bezier(0.25, 1, 0.5, 1);
                    }

                    .color-drawn {
                         opacity: 0;
                         clip-path: circle(0% at 50% 52%);
                         filter: saturate(0.9) brightness(0.98);
                    }

                    .mask-stroke {
                         fill: none;
                         stroke: white;
                         stroke-width: 82;
                         stroke-linecap: round;
                         stroke-linejoin: round;
                         stroke-dasharray: 1;
                         stroke-dashoffset: 1;
                    }

                    .draw-04,
                    .draw-07,
                    .draw-11,
                    .draw-12 {
                         stroke-width: 62;
                    }

                    .live-ink {
                         opacity: 0;
                         transition: opacity 0.8s ease;
                         filter:
                              drop-shadow(0 0 0.35px rgba(40, 30, 30, 0.55))
                              drop-shadow(0 0 5px rgba(150, 120, 155, 0.08));
                    }

                    .pen-stroke {
                         fill: none;
                         stroke: rgba(32, 27, 28, 0.92);
                         stroke-width: 4.2;
                         stroke-linecap: round;
                         stroke-linejoin: round;
                         stroke-dasharray: 1;
                         stroke-dashoffset: 1;
                    }

                    .pen-stroke.draw-04,
                    .pen-stroke.draw-07,
                    .pen-stroke.draw-11,
                    .pen-stroke.draw-12 {
                         stroke-width: 3.1;
                    }

                    [data-stage="drawing"] .live-ink,
                    [data-stage="fill"] .live-ink {
                         opacity: 1;
                    }

                    [data-stage="final"] .live-ink {
                         opacity: 0.18;
                    }

                    [data-stage="drawing"] .sketch-drawn,
                    [data-stage="fill"] .sketch-drawn,
                    [data-stage="final"] .sketch-drawn {
                         opacity: 1;
                    }

                    [data-stage="drawing"] .mask-stroke,
                    [data-stage="drawing"] .pen-stroke {
                         animation: revealStroke 0.95s cubic-bezier(0.35, 0, 0.2, 1) forwards;
                    }

                    [data-stage="fill"] .mask-stroke,
                    [data-stage="final"] .mask-stroke,
                    [data-stage="fill"] .pen-stroke,
                    [data-stage="final"] .pen-stroke {
                         stroke-dashoffset: 0;
                    }

                    [data-stage="fill"] .sketch-drawn {
                         opacity: 0.86;
                         filter: contrast(1.04) saturate(0.78);
                    }

                    [data-stage="final"] .sketch-drawn {
                         opacity: 0.22;
                         filter: contrast(1.02) saturate(0.72);
                    }

                    [data-stage="fill"] .color-drawn {
                         animation: colorWash 1.8s cubic-bezier(0.25, 1, 0.5, 1) forwards;
                    }

                    [data-stage="final"] .color-drawn {
                         opacity: 1;
                         clip-path: circle(78% at 50% 52%);
                         filter: saturate(1) brightness(1) drop-shadow(0 0 18px rgba(190, 132, 255, 0.18));
                    }

                    .draw-01 { animation-delay: 0.08s !important; }
                    .draw-02 { animation-delay: 0.72s !important; }
                    .draw-03 { animation-delay: 1.36s !important; }
                    .draw-04 { animation-delay: 2.15s !important; }
                    .draw-05 { animation-delay: 2.95s !important; }
                    .draw-06 { animation-delay: 3.6s !important; }
                    .draw-07 { animation-delay: 4.15s !important; }
                    .draw-08 { animation-delay: 4.82s !important; }
                    .draw-09 { animation-delay: 5.46s !important; }
                    .draw-10 { animation-delay: 6.1s !important; }
                    .draw-11 { animation-delay: 6.72s !important; }
                    .draw-12 { animation-delay: 7.32s !important; }

                    .pencil-tip {
                         position: absolute;
                         z-index: 5;
                         left: 12%;
                         top: 8%;
                         width: 46px;
                         height: 46px;
                         opacity: 0;
                         transform: translate(-50%, -50%) rotate(-18deg);
                    }

                    .pencil-core {
                         position: absolute;
                         left: 19px;
                         top: 7px;
                         width: 4px;
                         height: 38px;
                         border-radius: 999px;
                         background: linear-gradient(to bottom, #2b2134, #0f0b12);
                         transform: rotate(42deg);
                    }

                    .pencil-core::after {
                         content: "";
                         position: absolute;
                         left: -4px;
                         bottom: -3px;
                         width: 12px;
                         height: 12px;
                         border-radius: 50%;
                         background: rgba(250, 232, 255, 0.9);
                         box-shadow: 0 0 12px rgba(216, 180, 254, 0.85);
                    }

                    .pencil-glow {
                         position: absolute;
                         left: 8px;
                         top: 24px;
                         width: 58px;
                         height: 2px;
                         border-radius: 999px;
                         background: linear-gradient(90deg, rgba(216,180,254,0), rgba(216,180,254,0.75), rgba(216,180,254,0));
                         filter: blur(1px);
                         transform: rotate(23deg);
                    }

                    [data-stage="drawing"] .pencil-tip {
                         opacity: 1;
                         animation: pencilTravel 8.08s linear forwards;
                    }

                    [data-stage="fill"] .pencil-tip,
                    [data-stage="final"] .pencil-tip {
                         opacity: 0;
                    }

                    @keyframes revealStroke {
                         from {
                              stroke-dashoffset: 1;
                         }
                         to {
                              stroke-dashoffset: 0;
                         }
                    }

                    @keyframes pencilTravel {
                         0% { left: 13%; top: 7%; transform: translate(-50%, -50%) rotate(-18deg); }
                         7% { left: 16%; top: 34%; transform: translate(-50%, -50%) rotate(8deg); }
                         14% { left: 88%; top: 7%; transform: translate(-50%, -50%) rotate(16deg); }
                         21% { left: 84%; top: 34%; transform: translate(-50%, -50%) rotate(-8deg); }
                         30% { left: 50%; top: 21%; transform: translate(-50%, -50%) rotate(9deg); }
                         39% { left: 33%; top: 31%; transform: translate(-50%, -50%) rotate(-14deg); }
                         48% { left: 50%; top: 43%; transform: translate(-50%, -50%) rotate(5deg); }
                         56% { left: 52%; top: 31%; transform: translate(-50%, -50%) rotate(-6deg); }
                         64% { left: 52%; top: 54%; transform: translate(-50%, -50%) rotate(12deg); }
                         72% { left: 12%; top: 43%; transform: translate(-50%, -50%) rotate(-11deg); }
                         80% { left: 88%; top: 43%; transform: translate(-50%, -50%) rotate(13deg); }
                         88% { left: 50%; top: 68%; transform: translate(-50%, -50%) rotate(-5deg); }
                         95% { left: 80%; top: 78%; transform: translate(-50%, -50%) rotate(8deg); }
                         100% { left: 103%; top: 88%; opacity: 0; transform: translate(-50%, -50%) rotate(5deg); }
                    }

                    @keyframes colorWash {
                         0% {
                              opacity: 0;
                              clip-path: circle(0% at 50% 52%);
                              filter: saturate(0.75) brightness(1.02);
                         }
                         58% {
                              opacity: 0.82;
                         }
                         100% {
                              opacity: 1;
                              clip-path: circle(78% at 50% 52%);
                              filter: saturate(1) brightness(1);
                         }
                    }

                    @keyframes fadeIn {
                         from { opacity: 0; }
                         to { opacity: 1; }
                    }

                    @media (prefers-reduced-motion: reduce) {
                         .sketch-drawn,
                         .color-drawn {
                              animation: none !important;
                              clip-path: none !important;
                              filter: none !important;
                              opacity: 1 !important;
                         }

                         .mask-stroke,
                         .pen-stroke {
                              stroke-dashoffset: 0 !important;
                         }

                         .live-ink {
                              opacity: 1 !important;
                         }

                         .pencil-tip {
                              display: none;
                         }
                    }

                    @media (max-width: 640px) {
                         .secret-note-card {
                              min-height: 158px;
                              padding: 22px 22px 24px;
                         }

                         .secret-note-index {
                              font-size: 18px;
                              right: 20px;
                              top: 22px;
                         }
                    }
               `}</style>
          </div>
     );
};

export default KuromiEasterEgg;
