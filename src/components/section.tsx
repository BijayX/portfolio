import { PropsWithChildren } from 'react';

type TProps = PropsWithChildren<{
  id: string;
  title: string;
}>;

// Résumé-style section: the name sits in a narrow left column on wide
// screens (and stays in view while the content scrolls), above it on mobile.
export const Section = ({ id, title, children }: TProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="scroll-mt-6 border-t py-14 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-12 lg:py-16"
  >
    <h2
      id={`${id}-title`}
      className="mb-6 text-[15px] font-semibold leading-6 md:sticky md:top-8 md:mb-0 md:self-start"
    >
      {title}
    </h2>
    <div className="min-w-0">{children}</div>
  </section>
);
