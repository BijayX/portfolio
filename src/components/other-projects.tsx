import { Section } from '@/components/section';
import { earlierProjects, ownProjects } from '@/lib/data';

export const OtherProjects = () => (
  <Section id="projects" title="Other projects">
    {ownProjects.map((project) => (
      <article key={project.name}>
        <h3 className="text-lg font-semibold">{project.name}</h3>
        <p className="text-muted-foreground text-[15px]">{project.summary}</p>
        <p className="mt-3 max-w-[68ch]">{project.description}</p>
        <p className="text-muted-foreground mt-3 text-sm">
          {project.stack.join(', ')}. {project.note}
        </p>
      </article>
    ))}

    <h3 className="mt-10 font-semibold">Earlier projects</h3>
    <ul className="mt-3 border-b">
      {earlierProjects.map((project) => (
        <li
          key={project.name}
          className="grid gap-x-6 gap-y-1 border-t py-3.5 sm:grid-cols-[150px_minmax(0,1fr)_auto]"
        >
          <span className="font-medium">{project.name}</span>
          <span className="text-muted-foreground">
            {project.description}{' '}
            <span className="whitespace-nowrap">({project.stack})</span>
          </span>
          <span className="flex gap-4 text-sm">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link font-medium"
              >
                {link.label}
              </a>
            ))}
          </span>
        </li>
      ))}
    </ul>
  </Section>
);
