import { siteMeta } from "@/data/birthdayArchive";

/**
 * @component Navbar
 * @description Renders compact archive navigation for the single-page site.
 */
export default function Navbar() {
     const navItems = [
          { label: "入口", href: "#home-container" },
          { label: "时间线", href: "#services-container" },
          { label: "18帧", href: "#featured-container" },
          { label: "档案", href: "#gallery-container" },
          { label: "笔记", href: "#contact-container" },
     ];

     return (
          <nav className="pointer-events-none absolute inset-x-0 top-0 z-50 bg-background/72 px-5 py-5 backdrop-blur-sm sm:px-10 lg:px-16">
               <div className="flex items-center justify-between gap-4">
                    <a
                         href="#home-container"
                         className="pointer-events-auto text-sm font-medium leading-none tracking-[0.12em] text-text/72 sm:text-base"
                    >
                         {siteMeta.siteTitle}
                    </a>

                    <div className="pointer-events-auto hidden items-center gap-5 text-[11px] font-light tracking-[0.12em] text-text/62 md:flex">
                         {navItems.map((item) => (
                              <a
                                   key={item.href}
                                   href={item.href}
                                   className="transition duration-300 hover:text-accent"
                              >
                                   {item.label}
                              </a>
                         ))}
                    </div>
               </div>
          </nav>
     );
}
