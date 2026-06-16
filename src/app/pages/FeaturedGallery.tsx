import Image from "next/image";
import { photoFrames, siteMeta } from "@/data/birthdayArchive";

/**
 * @component FeaturedGallery
 * @description A static editorial entry for the selected frames in the birthday archive.
 */
export default function FeaturedGallery() {
     const selectedFrames = photoFrames.filter((frame) =>
          ["S", "A"].includes(frame.priority),
     );
     const coverFrame =
          selectedFrames.find((frame) => frame.priority === "S") ??
          selectedFrames[0];
     const featuredFrames = selectedFrames.filter(
          (frame) => frame.priority === "A",
     );
     const getFeaturedAspectClass = (frameId: string, index: number) => {
          const frameAspectMap: Record<string, string> = {
               "frame-03": "aspect-[4/3]",
               "frame-05": "aspect-[9/16]",
               "frame-06": "aspect-[9/16]",
               "frame-07": "aspect-[9/16]",
          };

          return (
               frameAspectMap[frameId] ??
               (index % 2 === 0 ? "aspect-[4/5]" : "aspect-[5/4]")
          );
     };

     return (
          <section
               id="featured-container"
               className="relative min-h-screen w-full overflow-hidden bg-background px-5 py-20 sm:px-10 lg:px-16"
          >
               <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                         <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-taupe sm:text-xs">
                              THE 18 FRAMES
                         </p>
                         <h2 className="max-w-3xl font-serif text-[clamp(2.15rem,4vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.018em] text-text">
                              不是相册，是一些被留下的瞬间。
                         </h2>
                    </div>

                    <p className="max-w-105 text-sm font-light leading-7 text-text/62 [text-wrap:pretty] lg:text-right">
                         十八张照片，不是为了展示全部，只是把那些值得被记住的片刻，轻轻放好。
                    </p>
               </div>

               {coverFrame ? (
                    <div className="relative z-10 mt-16 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(260px,360px)] lg:items-end">
                         <figure className="group w-full max-w-[560px] lg:max-w-[620px]">
                              <div className="relative aspect-[2/3] max-h-[72vh] overflow-hidden border border-line bg-paper p-3 shadow-custom">
                                   <div className="relative h-full w-full overflow-hidden">
                                        <Image
                                             data-cursor-hover
                                             data-cursor-size="90"
                                             src={coverFrame.src}
                                             alt={coverFrame.alt}
                                             fill
                                             sizes="(max-width: 1024px) 100vw, 68vw"
                                             className="object-cover opacity-92 saturate-75 transition duration-700 group-hover:scale-[1.02] group-hover:opacity-100"
                                             style={{
                                                  objectPosition:
                                                       coverFrame.objectPosition ??
                                                       "center center",
                                             }}
                                             priority
                                        />
                                   </div>
                              </div>
                         </figure>

                         <div className="border-t border-accent/40 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                              <p className="mb-5 text-xs font-light uppercase tracking-[0.2em] text-accent">
                                   FRAME 01 / 18
                              </p>
                              <div className="mb-8">
                                   <p className="text-xl font-medium tracking-[0.08em] text-text">
                                        {coverFrame.label}
                                   </p>
                              </div>
                              <p className="text-sm font-light leading-7 text-text/62 [text-wrap:pretty]">
                                   {coverFrame.caption}
                              </p>
                              <p className="mt-10 font-serif text-4xl leading-none text-taupe/35 sm:text-5xl">
                                   {siteMeta.birthdayDate}
                              </p>
                         </div>
                    </div>
               ) : null}

               <div className="relative z-10 mt-18 grid gap-8 md:grid-cols-2 lg:mt-22 lg:grid-cols-3">
                    {featuredFrames.map((frame, index) => (
                         <figure
                              key={frame.id}
                              className={`group border-t border-text/12 pt-4 ${
                                   index % 3 === 1
                                        ? "lg:translate-y-14"
                                        : index % 3 === 2
                                          ? "lg:-translate-y-8"
                                          : ""
                              }`}
                         >
                              <div
                                   className={`relative overflow-hidden border border-line bg-paper p-2 ${getFeaturedAspectClass(
                                        frame.id,
                                        index,
                                   )} max-h-[60vh]`}
                              >
                                   <div className="relative h-full w-full overflow-hidden">
                                        <Image
                                             data-cursor-hover
                                             data-cursor-size="70"
                                             src={frame.src}
                                             alt={frame.alt}
                                             fill
                                             sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                             className="object-cover opacity-88 saturate-75 transition duration-700 group-hover:scale-[1.02] group-hover:opacity-100"
                                             style={{
                                                  objectPosition:
                                                       frame.objectPosition ??
                                                       "center center",
                                             }}
                                        />
                                   </div>
                              </div>

                              <figcaption className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2">
                                   <span className="font-serif text-2xl leading-none text-accent/78 sm:text-3xl">
                                        {String(index + 2).padStart(2, "0")}
                                   </span>
                                   <div>
                                        <div className="mb-2">
                                             <p className="text-sm font-medium tracking-[0.08em] text-text/76">
                                                  {frame.label}
                                             </p>
                                        </div>
                                        <p className="text-sm font-light leading-6 text-text/52 [text-wrap:pretty]">
                                             {frame.caption}
                                        </p>
                                   </div>
                              </figcaption>
                         </figure>
                    ))}
               </div>
               <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(208,165,151,0.12),transparent_28%)]" />
          </section>
     );
}
