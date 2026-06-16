import Image from "next/image";
import {
     personalityKeywords,
     photoFrames,
     siteMeta,
} from "@/data/birthdayArchive";

/**
 * @component Profile
 * @description An editorial About Her section built from archive keywords.
 */
export default function Profile() {
     const aboutFrame =
          photoFrames.find((frame) => frame.id === "frame-13") ??
          photoFrames.find((frame) => frame.priority === "S");

     return (
          <section
               id="profile-container"
               className="relative min-h-screen w-full overflow-hidden bg-background px-5 py-20 sm:px-10 lg:px-16"
          >
               <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-end">
                    <div>
                         <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-taupe sm:text-xs">
                              ABOUT HER / PIECES
                         </p>
                         <h2 className="max-w-2xl font-serif text-[clamp(2.15rem,4vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.018em] text-text">
                              她的一些切片
                         </h2>
                    </div>

                    <p className="max-w-105 text-base font-light leading-7 text-text/62 [text-wrap:pretty] lg:justify-self-end lg:text-right">
                         有些人不是靠一张完美照片被记住，而是靠那些反复出现的小细节。
                    </p>
               </div>

               <div className="relative z-10 mt-16 grid gap-10 lg:grid-cols-[minmax(320px,0.55fr)_minmax(280px,0.45fr)] lg:items-center">
                    {aboutFrame ? (
                         <figure className="group w-full max-w-[680px]">
                              <div className="relative aspect-[4/5] max-h-[70vh] overflow-hidden border border-line bg-paper p-3 shadow-custom sm:aspect-[16/11] lg:aspect-[4/5]">
                                   <div className="relative h-full w-full overflow-hidden">
                                        <Image
                                             data-cursor-hover
                                             data-cursor-size="90"
                                             src={aboutFrame.src}
                                             alt={aboutFrame.alt}
                                             fill
                                             sizes="(max-width: 1024px) 100vw, 58vw"
                                             className="object-cover opacity-88 saturate-75 transition duration-700 group-hover:scale-[1.02] group-hover:opacity-100"
                                             style={{
                                                  objectPosition:
                                                       aboutFrame.objectPosition ??
                                                       "center center",
                                             }}
                                        />
                                   </div>
                              </div>
                              <figcaption className="mt-4 border-t border-text/12 pt-3">
                                   <span className="text-xs font-light uppercase tracking-[0.18em] text-text/42">
                                        {aboutFrame.label}
                                   </span>
                              </figcaption>
                         </figure>
                    ) : null}

                    <div className="border-l border-accent/35 pl-6 sm:pl-8">
                         <p className="mb-8 text-[11px] font-light uppercase tracking-[0.22em] text-accent">
                              {siteMeta.birthdayDate} / 关于认真看见
                         </p>
                         <p className="max-w-115 text-xl font-light leading-[1.8] text-text/78 [text-wrap:pretty] sm:text-[22px]">
                              <span className="block">
                                   有些人不是因为被隆重介绍才特别。
                              </span>
                              <span className="mt-2 block">
                                   是当你认真看见她的时候，才发现她
                                   <span className="whitespace-nowrap">
                                        本来就特别。
                                   </span>
                              </span>
                         </p>
                    </div>
               </div>

               <div className="relative z-10 mt-18 grid gap-x-8 gap-y-10 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
                    {personalityKeywords.map((keyword, index) => (
                         <article
                              key={keyword.id}
                              className={`border-l border-line pl-5 ${
                                   index % 3 === 1 ? "lg:translate-y-8" : ""
                              }`}
                         >
                              <p className="mb-4 font-serif text-3xl leading-none text-accent/72 sm:text-4xl">
                                   {String(index + 1).padStart(2, "0")}
                              </p>
                              <div className="mb-4 flex items-baseline justify-between gap-4">
                                   <h3 className="text-base font-medium tracking-[0.08em] text-text/78">
                                        {keyword.title}
                                   </h3>
                                   <p className="text-[11px] font-light uppercase tracking-[0.18em] text-text/36">
                                        {keyword.label}
                                   </p>
                              </div>
                              <p className="text-sm font-light leading-7 text-text/54 [text-wrap:pretty]">
                                   {keyword.description}
                              </p>
                         </article>
                    ))}
               </div>
               <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(216,167,160,0.10),transparent_30%)]" />
          </section>
     );
}
