import Logo from "./Logo";

// Never show a year earlier than the site's launch; later builds pick up the current year.
const LAUNCH_YEAR = 2027;
const year = Math.max(new Date().getFullYear(), LAUNCH_YEAR);

export default function Footer() {
  return (
    <footer className="bg-ink-alt">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pb-12 pt-6 font-mono text-xs text-subtle">
          <span className="inline-flex items-center gap-3">
            <Logo size={26} className="text-cream" />
            Built in New York, one percent at a time.
          </span>
          <span>© {year} Crosve Lucero · 40.7295° N, 73.9965° W</span>
        </div>
      </div>
    </footer>
  );
}
