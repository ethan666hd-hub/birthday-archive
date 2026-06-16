"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { siteMeta, timelineItems } from "@/data/birthdayArchive";
import styles from "./TimelineArchive.module.css";

/**
 * @component Services
 * @description A scroll-linked private archive timeline that resolves at 06 / 18.
 */
export default function Services() {
     const sectionRef = useRef<HTMLElement | null>(null);
     const itemRefs = useRef<Array<HTMLElement | null>>([]);
     const activeIndexRef = useRef(0);
     const [activeIndex, setActiveIndex] = useState(0);
     const [visibleItems, setVisibleItems] = useState<Set<number>>(
          () => new Set([0]),
     );
     const [progress, setProgress] = useState(0);

     useEffect(() => {
          const prefersReducedMotion = window.matchMedia(
               "(prefers-reduced-motion: reduce)",
          ).matches;

          if (prefersReducedMotion) {
               setProgress(1);
               setVisibleItems(new Set(timelineItems.map((_, index) => index)));
               activeIndexRef.current = timelineItems.length - 1;
               setActiveIndex(timelineItems.length - 1);
               return;
          }

          const observers = itemRefs.current
               .map((item, index) => ({ item, index }))
               .filter(
                    (
                         entry,
                    ): entry is {
                         item: HTMLElement;
                         index: number;
                    } => Boolean(entry.item),
               );

          const intersectionObserver = new IntersectionObserver(
               (entries) => {
                    setVisibleItems((current) => {
                         const next = new Set(current);
                         for (const entry of entries) {
                              const index = Number(
                                   (entry.target as HTMLElement).dataset.index,
                              );
                              if (entry.isIntersecting) {
                                   next.add(index);
                              }
                         }
                         return next;
                    });

                    // Visibility and active image state are intentionally
                    // separate so the preview does not flicker near boundaries.
               },
               {
                    root: null,
                    rootMargin: "-24% 0px -34% 0px",
                    threshold: [0.18, 0.32, 0.5],
               },
          );

          for (const { item } of observers) {
               intersectionObserver.observe(item);
          }

          let rafId = 0;

          const updateProgress = () => {
               if (!sectionRef.current) {
                    return;
               }

               const rect = sectionRef.current.getBoundingClientRect();
               const viewportHeight = window.innerHeight;
               const start = viewportHeight * 0.68;
               const end = -rect.height + viewportHeight * 0.34;
               const nextProgress = (start - rect.top) / (start - end);

               setProgress(Math.min(1, Math.max(0, nextProgress)));

               const activationY = viewportHeight * 0.48;
               let closestIndex: number | null = null;
               let closestDistance = Number.POSITIVE_INFINITY;

               itemRefs.current.forEach((item, index) => {
                    if (!item) {
                         return;
                    }

                    const itemRect = item.getBoundingClientRect();
                    const isNearViewport =
                         itemRect.bottom > viewportHeight * 0.16 &&
                         itemRect.top < viewportHeight * 0.82;

                    if (!isNearViewport) {
                         return;
                    }

                    const itemCenter = itemRect.top + itemRect.height / 2;
                    const distance = Math.abs(itemCenter - activationY);

                    if (distance < closestDistance) {
                         closestDistance = distance;
                         closestIndex = index;
                    }
               });

               if (closestIndex === null) {
                    return;
               }

               const currentItem = itemRefs.current[activeIndexRef.current];
               const currentRect = currentItem?.getBoundingClientRect();
               const currentCenter = currentRect
                    ? currentRect.top + currentRect.height / 2
                    : null;
               const currentDistance =
                    currentCenter === null
                         ? Number.POSITIVE_INFINITY
                         : Math.abs(currentCenter - activationY);
               const switchBuffer = Math.min(96, viewportHeight * 0.12);
               const shouldSwitch =
                    closestIndex !== activeIndexRef.current &&
                    (currentDistance === Number.POSITIVE_INFINITY ||
                         closestDistance + switchBuffer < currentDistance);

               if (shouldSwitch) {
                    activeIndexRef.current = closestIndex;
                    setActiveIndex(closestIndex);
               }
          };

          const handleScroll = () => {
               window.cancelAnimationFrame(rafId);
               rafId = window.requestAnimationFrame(updateProgress);
          };

          updateProgress();
          window.addEventListener("scroll", handleScroll, { passive: true });
          window.addEventListener("resize", handleScroll);

          return () => {
               intersectionObserver.disconnect();
               window.cancelAnimationFrame(rafId);
               window.removeEventListener("scroll", handleScroll);
               window.removeEventListener("resize", handleScroll);
          };
     }, []);

     const activeItem = timelineItems[activeIndex] ?? timelineItems[0];

     return (
          <section
               ref={sectionRef}
               id="services-container"
               className={styles["timeline-section"]}
               style={
                    {
                         "--timeline-progress": progress,
                    } as CSSProperties
               }
          >
               <div className={styles["timeline-shell"]}>
                    <div className={styles["timeline-heading"]}>
                         <div>
                              <p className={styles["timeline-eyebrow"]}>
                                   TIMELINE / 2026 / {siteMeta.birthdayDate}
                              </p>
                              <h2 className={styles["timeline-title"]}>
                                   时间慢慢走到今天
                              </h2>
                              <p className={styles["timeline-subtitle"]}>
                                   时间慢慢走到今天，为她轻轻停了一下。
                              </p>
                         </div>

                         <p className={styles["timeline-description"]}>
                              有些片刻一开始只是普通日子，后来才发现，它们都在慢慢靠近同一个日期。
                         </p>
                    </div>

                    <div className={styles["timeline-layout"]}>
                         <div className={styles["timeline-track"]}>
                              <div className={styles["timeline-line"]} />
                              <div
                                   aria-hidden="true"
                                   className={styles["timeline-line-progress"]}
                              />

                              {timelineItems.map((item, index) => {
                                   const isBirthday = item.type === "birthday";
                                   const isVisible = visibleItems.has(index);
                                   const isActive = activeIndex === index;

                                   return (
                                        <article
                                             ref={(node) => {
                                                  itemRefs.current[index] =
                                                       node;
                                             }}
                                             key={item.id}
                                             data-index={index}
                                             className={[
                                                  styles["timeline-item"],
                                                  isVisible
                                                       ? styles["is-visible"]
                                                       : "",
                                                  isActive
                                                       ? styles["is-active"]
                                                       : "",
                                                  isBirthday
                                                       ? styles["birthday-node"]
                                                       : "",
                                             ]
                                                  .filter(Boolean)
                                                  .join(" ")}
                                        >
                                             <div
                                                  className={
                                                       styles["timeline-dot"]
                                                  }
                                             />

                                             <div
                                                  className={
                                                       styles["timeline-card"]
                                                  }
                                             >
                                                  <p
                                                       className={
                                                            styles[
                                                                 "timeline-date"
                                                            ]
                                                       }
                                                  >
                                                       {item.date}
                                                  </p>
                                                  <h3
                                                       className={
                                                            styles[
                                                                 "timeline-item-title"
                                                            ]
                                                       }
                                                  >
                                                       {item.title}
                                                  </h3>
                                                  <p
                                                       className={
                                                            styles[
                                                                 "timeline-copy"
                                                            ]
                                                       }
                                                  >
                                                       {item.description}
                                                  </p>

                                                  {item.image ? (
                                                       <figure
                                                            className={
                                                                 styles[
                                                                      "timeline-mobile-image"
                                                                 ]
                                                            }
                                                       >
                                                            <Image
                                                                 src={
                                                                      item.image
                                                                 }
                                                                 alt={
                                                                      item.title
                                                                 }
                                                                 fill
                                                                 sizes="(max-width: 768px) 90vw, 0vw"
                                                                 className={
                                                                      styles[
                                                                           "timeline-preview-image"
                                                                      ]
                                                                 }
                                                            />
                                                       </figure>
                                                  ) : null}

                                                  {isBirthday ? (
                                                       <div
                                                            className={
                                                                 styles[
                                                                      "birthday-note"
                                                                 ]
                                                            }
                                                       >
                                                            <p>
                                                                 今天，时间稍微停了一下，为你。
                                                            </p>
                                                            <span>
                                                                 {
                                                                      siteMeta.ageText
                                                                 }{" "}
                                                                 ·{" "}
                                                                 {
                                                                      siteMeta.personName
                                                                 }
                                                            </span>
                                                       </div>
                                                  ) : null}
                                             </div>
                                        </article>
                                   );
                              })}

                              <div className={styles["archive-transition"]}>
                                   <p>那些被保存下来的瞬间，还在下面</p>
                                   <a href="#featured-container">
                                        继续翻阅 18 帧
                                   </a>
                              </div>
                         </div>

                         <aside
                              className={styles["timeline-preview"]}
                              aria-label="Timeline image preview"
                         >
                              <div className={styles["timeline-preview-frame"]}>
                                   {activeItem.image ? (
                                        <Image
                                             key={activeItem.id}
                                             src={activeItem.image}
                                             alt={activeItem.title}
                                             fill
                                             sizes="(max-width: 1024px) 0vw, 36vw"
                                             className={
                                                  styles[
                                                       "timeline-preview-image"
                                                  ]
                                             }
                                        />
                                   ) : null}
                              </div>
                              <p className={styles["timeline-preview-caption"]}>
                                   {activeItem.date} / {activeItem.title}
                              </p>
                         </aside>
                    </div>
               </div>
          </section>
     );
}
