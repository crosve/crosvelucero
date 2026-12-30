import { SITE } from "@/lib/site";
import Logo from "./Logo";

interface NavItem {
  label: string;
  href: string;
}

// Each href must match a section id on the home page.
const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Route", href: "#route" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="container-page flex min-h-[72px] flex-wrap items-center justify-between gap-x-3"
      >
        <a href="#home" className="inline-flex min-h-[44px] items-center gap-3 text-cream">
          <Logo size={34} animated />
          <span className="font-display text-[21px] font-semibold">{SITE.name}</span>
        </a>
        <ul className="-mr-3 flex flex-wrap items-center">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex p-3 font-mono text-[13px] text-muted transition-colors duration-200 hover:text-cream"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
