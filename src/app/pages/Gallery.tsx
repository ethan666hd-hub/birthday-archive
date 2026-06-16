import Image from "next/image";
import { photoFrames, siteMeta } from "@/data/birthdayArchive";

/**
 * @component Gallery
 * @description A static archive gallery for quiet frames and hidden fragments.
 */
export default function Gallery() {
     const archiveFrames = photoFrames.filter((frame) =>
          ["B", "C"].includes(frame.priority),
     );
     const getArchiveAspectClass = (frameId: string, index: number) => {
          const frameAspectMap: Record<string, string> = {
               "frame-08": "aspect-[4/5]",
               "frame-12": "aspect-[9/16]",
               "frame-16": "aspect-[3/2]",
               "frame-17": "aspect-[3/4]",
          };

          return (
               frameAspectMap[frameId] ??
               (index % 3 === 0
                    ? "aspect-[16/9]"
                    : index % 3 === 1
                      ? "aspect-[5/4]"
                      : "aspect-[4/5]")
          );
     };

     return (
          <section
               id="gallery-container"
               className="relative min-h-screen w-full overflow-hidden bg-background px-5 py-20 sm:px-10 lg:px-16"
          >
               <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-end">
                    <div>
                         <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-taupe sm:text-xs">
                              ARCHIVE / QUIET FRAMES
                         </p>
                         <h2 className="max-w-2xl font-serif text-[clamp(2.15rem,4vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.018em] text-text">
                              安静留下来的部分
                         </h2>
                    </div>

                    <p className="max-w-110 text-sm font-light leading-7 text-text/62 [text-wrap:pretty] lg:justify-self-end lg:text-right">
                         不是每一帧都需要成为封面。有些照片只是很轻，却刚好装着一种安静的记忆。
                    </p>
               </div>

               <div className="relative z-10 mt-16 space-y-10 lg:mt-20">
                    {archiveFrames.map((frame, index) => {
                         const frameNumber = Number(
                              frame.id.replace("frame-", ""),
                         );
                         const isHidden = frame.priority === "C";
                         const isOffset = index % 2 === 1;

                         return (
                              <article
                                   key={`${frame.id}-archive`}
                                   className={`grid gap-5 border-t border-text/12 pt-5 md:grid-cols-[minmax(180px,0.42fr)_minmax(0,1fr)] md:items-end ${
                                        isOffset
                                             ? "md:ml-auto md:max-w-5xl"
                                             : "md:max-w-6xl"
                                   }`}
                              >
                                   <div
                                        className={`order-2 md:order-1 ${
                                             isOffset ? "md:text-right" : ""
                                        }`}
                                   >
                                        <div
                                             className={`mb-5 flex items-baseline gap-4 ${
                                                  isOffset
                                                       ? "md:justify-end"
                                                       : ""
                                             }`}
                                        >
                                             <span className="font-serif text-3xl leading-none text-accent/70 sm:text-4xl">
                                                  {String(
                                                       frameNumber || index + 1,
                                                  ).padStart(2, "0")}
                                             </span>
                                             <span className="text-xs font-light uppercase tracking-[0.18em] text-text/36">
                                                  / 18
                                             </span>
                                        </div>

                                        <p className="mb-3 text-sm font-medium tracking-[0.08em] text-text/74">
                                             {frame.label}
                                        </p>
                                        <p className="text-sm font-light leading-6 text-text/50 [text-wrap:pretty]">
                                             {frame.caption}
                                        </p>
                                   </div>

                                   <figure
                                        className={`group order-1 md:order-2 ${
                                             isOffset ? "md:-order-none" : ""
                                        }`}
                                   >
                                        <div
                                             className={`relative overflow-hidden border bg-paper p-2 shadow-custom ${
                                                  isHidden
                                                       ? "border-accent/24"
                                                       : "border-text/10"
                                             } ${getArchiveAspectClass(frame.id, index)} max-h-[64vh]`}
                                        >
                                             <div className="relative h-full w-full overflow-hidden">
                                                  <Image
                                                       data-cursor-hover
                                                       data-cursor-size="70"
                                                       src={frame.src}
                                                       alt={frame.alt}
                                                       fill
                                                       sizes="(max-width: 768px) 100vw, 70vw"
                                                       className={`object-cover transition duration-700 group-hover:scale-[1.02] group-hover:opacity-100 ${
                                                            isHidden
                                                                 ? "opacity-72 saturate-50"
                                                                 : "opacity-88 saturate-75"
                                                       }`}
                                                       style={{
                                                            objectPosition:
                                                                 frame.objectPosition ??
                                                                 "center center",
                                                       }}
                                                  />
                                             </div>
                                             {isHidden ? (
                                                  <div className="absolute inset-0 bg-background/12" />
                                             ) : null}
                                        </div>
                                   </figure>
                              </article>
                         );
                    })}
               </div>

               <div className="pointer-events-none relative z-10 mt-18 flex items-end justify-between border-t border-text/12 pt-6">
                    <p className="max-w-80 text-xs font-light uppercase leading-6 tracking-[0.18em] text-text/38">
                         那些没有被放在最前面的瞬间，也在慢慢组成这一天。
                    </p>
                    <p className="font-serif text-3xl leading-none text-text/20 sm:text-5xl">
                         {siteMeta.birthdayDate}
                    </p>
               </div>

               <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(200,169,106,0.10),transparent_30%)]" />
          </section>
     );
}
