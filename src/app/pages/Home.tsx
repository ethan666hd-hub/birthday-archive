import Image from "next/image";
import { hero_bg } from "public";
import { openingLines, photoFrames, siteMeta } from "@/data/birthdayArchive";

/**
 * @component Home
 * @description A warm paper-like editorial cover for the private birthday archive.
 */
export default function Home() {
     const coverFrame =
          photoFrames.find((frame) => frame.priority === "S") ?? photoFrames[0];

     return (
          <section
               id="home-container"
               className="relative min-h-screen w-full overflow-hidden bg-background px-5 pb-14 pt-24 sm:px-10 sm:pt-28 lg:px-16"
          >
               <Image
                    src={hero_bg}
                    alt="Soft archive wash"
                    className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-[0.035] saturate-50"
               />
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(216,167,160,0.16),transparent_28%),radial-gradient(circle_at_86%_18%,rgba(200,169,106,0.10),transparent_26%)]" />

               <div className="relative z-10 mx-auto grid min-h-[calc(100vh-10rem)] max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(280px,0.56fr)] lg:items-center">
                    <div>
                         <p className="mb-7 text-[11px] font-medium uppercase tracking-[0.28em] text-taupe sm:text-xs">
                              PRIVATE ARCHIVE / {siteMeta.birthdayDate}
                         </p>

                         <h1 className="max-w-3xl font-serif text-[clamp(2.5rem,6vw,5.5rem)] font-normal leading-[1] tracking-[-0.02em] text-text">
                              {siteMeta.siteTitle}
                         </h1>

                         <p className="mt-5 text-[17px] font-light tracking-[0.08em] text-accent sm:text-xl">
                              不是一份模板祝福，是为你留下的一天。
                         </p>

                         <p className="mt-8 max-w-92 text-sm font-light leading-7 text-muted [text-wrap:pretty] sm:text-base">
                              {siteMeta.subtitle}
                         </p>

                         <div className="mt-12 space-y-2 text-sm font-light leading-7 tracking-[0.08em] text-muted sm:text-base">
                              {openingLines.map((line) => (
                                   <p key={line}>{line}</p>
                              ))}
                         </div>
                    </div>

                    <figure className="w-full max-w-82 justify-self-end sm:max-w-96">
                         <div className="relative aspect-[4/5] max-h-[68vh] overflow-hidden border border-line bg-paper p-3 shadow-custom">
                              <div className="relative h-full w-full overflow-hidden">
                                   <Image
                                        src={coverFrame.src}
                                        alt={coverFrame.alt}
                                        fill
                                        sizes="(max-width: 1024px) 82vw, 31vw"
                                        className="object-cover opacity-95 saturate-[0.82]"
                                        style={{
                                             objectPosition:
                                                  coverFrame.objectPosition ??
                                                  "center center",
                                        }}
                                        priority
                                   />
                              </div>
                         </div>
                         <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-3 text-xs font-light uppercase tracking-[0.18em] text-muted">
                              <span>影像档案 / 01</span>
                              <span>{siteMeta.birthdayDate}</span>
                         </figcaption>
                    </figure>
               </div>

               <p className="relative z-10 mx-auto mt-8 max-w-7xl text-xs font-light tracking-[0.14em] text-muted">
                    向下翻阅这份生日档案
               </p>
          </section>
     );
}
