import { profileLinks } from '@/lib/data';

export const Footer = () => (
  <footer className="border-t">
    <div className="text-muted-foreground mx-auto flex max-w-[1040px] flex-wrap justify-between gap-4 px-6 py-8 text-sm">
      <p>© {new Date().getFullYear()} Bijay Kumar Shrestha</p>
      <ul className="flex gap-5">
        <li>
          <a href={profileLinks.github} className="hover:text-foreground">
            GitHub
          </a>
        </li>
        <li>
          <a href={profileLinks.linkedin} className="hover:text-foreground">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={profileLinks.cv} className="hover:text-foreground">
            CV (PDF)
          </a>
        </li>
      </ul>
    </div>
  </footer>
);
