import Image from 'next/image';

import { Section } from '@/components/section';
import { clientProjects } from '@/lib/data';

const hostname = (url: string) => new URL(url).hostname.replace(/^www\./, '');

export const ClientWork = () => (
  <Section id="work" title="Client work">
    <p className="text-muted-foreground max-w-[62ch]">
      Production apps for Australian clients, built and maintained with the UNO
      Technology team.
    </p>
    <ul className="mt-6 border-b">
      {clientProjects.map((project) => (
        <li
          key={project.name}
          className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 border-t py-6 sm:grid-cols-[52px_minmax(0,1fr)] sm:gap-x-5"
        >
          <div className="flex size-11 items-center justify-center overflow-hidden rounded-md border bg-white p-1.5 sm:size-[52px]">
            <Image
              src={project.logo}
              alt=""
              width={52}
              height={52}
              className="max-h-full w-auto object-contain"
            />
          </div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold leading-7">
                {project.name}
              </h3>
              {project.years && (
                <span className="text-muted-foreground text-sm tabular-nums">
                  {project.years}
                </span>
              )}
            </div>
            <p className="text-muted-foreground text-[15px]">
              {project.summary}
            </p>
            <p className="mt-3 max-w-[68ch]">{project.description}</p>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm">
              <p className="text-muted-foreground">
                {project.stack.join(', ')}
              </p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link font-medium"
              >
                {hostname(project.url)}
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);
