import { ThemeToggle } from '@/components/theme-toggle';
import { navLinks } from '@/lib/data';

export const Header = () => (
  <header className="border-b">
    <a
      href="#main"
      className="bg-primary text-primary-foreground sr-only rounded-md px-3 py-2 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
    >
      Skip to content
    </a>
    <div className="mx-auto flex max-w-[1040px] flex-wrap items-center gap-x-8 gap-y-1 px-6 py-3">
      <a href="#top" className="mr-auto font-semibold">
        Bijay Kumar Shrestha
      </a>
      <nav
        aria-label="Sections"
        className="order-last w-full sm:order-none sm:w-auto"
      >
        <ul className="text-muted-foreground -mx-2 flex flex-wrap text-[15px]">
          {navLinks.map(({ name, hash }) => (
            <li key={name}>
              <a
                href={hash}
                className="hover:text-foreground block rounded-md px-2 py-1.5 transition-colors"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <ThemeToggle />
    </div>
  </header>
);
