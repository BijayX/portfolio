import { Section } from '@/components/section';
import { openSource } from '@/lib/data';

export const OpenSource = () => (
  <Section id="open-source" title="Open source">
    <p className="text-muted-foreground max-w-[62ch]">
      Payment SDKs I maintain for Node and Laravel, published on npm and
      Packagist.
    </p>
    <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {openSource.map((pkg) => (
        <article key={pkg.name} className="border-t pt-5">
          <h3 className="text-lg font-semibold">{pkg.name}</h3>
          <p className="mt-2">{pkg.description}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 text-sm">
            {pkg.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </Section>
);
