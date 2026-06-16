import Image from "next/image";
import { contact_bg } from "public";
import KuromiEasterEgg from "@/components/KuromiEasterEgg";
import { birthdayLetter, siteMeta } from "@/data/birthdayArchive";

/**
 * @component Contact
 * @description The final birthday letter and closing title for the archive.
 */
export default function Contact() {
     const letterParagraphs = birthdayLetter.split("\n\n");

     return (
          <section
               id="contact-container"
               className="relative min-h-screen w-full overflow-hidden bg-background px-5 py-20 sm:px-10 lg:px-16"
          >
               <KuromiEasterEgg />

               <div className="relative z-10 grid min-h-[calc(100vh-9rem)] gap-12 lg:grid-cols-[minmax(280px,0.72fr)_minmax(0,1fr)] lg:items-end">
                    <div className="max-w-135">
                         <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-taupe sm:text-xs">
                              A SMALL NOTE
                         </p>
                         <h2 className="max-w-2xl font-serif text-[clamp(2.1rem,4vw,4rem)] font-normal leading-[1.08] tracking-[-0.018em] text-text">
                              在今天结束之前
                         </h2>
                         <p className="mt-4 text-[17px] font-light tracking-[0.08em] text-accent sm:text-xl">
                              还有几句话，想认真放在这里。
                         </p>
                    </div>

                    <div className="border-l border-accent/32 bg-paper/45 py-2 pl-6 sm:pl-8 lg:justify-self-end">
                         <div className="max-w-[680px] space-y-5 text-base font-light leading-[1.9] text-muted [text-wrap:pretty] sm:text-lg">
                              {letterParagraphs.map((paragraph) => (
                                   <p key={paragraph}>{paragraph}</p>
                              ))}
                         </div>
                    </div>
               </div>

               <div className="relative z-10 mx-auto mt-24 max-w-4xl border-t border-line pt-14 text-center">
                    <p className="mb-6 text-[11px] font-light uppercase tracking-[0.22em] text-muted">
                         FINAL / {siteMeta.birthdayDate}
                    </p>
                    <p className="mx-auto max-w-3xl font-serif text-[clamp(2.15rem,3.8vw,3.8rem)] leading-[1.04] tracking-[-0.012em] text-text">
                         {siteMeta.finalTitle}
                    </p>
                    <p className="mt-8 text-lg font-light text-text/70 sm:text-xl">
                         {siteMeta.personName}
                    </p>
                    <p className="mt-4 font-serif text-3xl leading-none text-accent sm:text-4xl">
                         {siteMeta.birthdayDate}
                    </p>
                    <p className="mt-6 text-sm font-light tracking-[0.16em] text-accent/78">
                         {siteMeta.ageText}
                    </p>

                    <p className="mx-auto mt-14 max-w-80 text-sm font-light leading-7 tracking-[0.08em] text-text/42 [text-wrap:pretty]">
                         把这一天，轻轻放在这里。
                    </p>
               </div>

               <Image
                    src={contact_bg}
                    alt="Final archive background"
                    className="absolute inset-0 z-[-1] object-cover object-center opacity-[0.035] saturate-50"
               />
               <div className="absolute inset-0 z-[-1] bg-background/86" />
               <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_78%,rgba(208,165,151,0.16),transparent_32%)]" />
          </section>
     );
}
