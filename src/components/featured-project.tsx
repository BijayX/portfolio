import Image from 'next/image';

import { Section } from '@/components/section';
import { featuredProject } from '@/lib/data';

export const FeaturedProject = () => {
  const { title, tagline, image, description, highlights, stack } =
    featuredProject;

  return (
    <Section id="flowpilot" title="Own product">
      <h3 className="text-2xl font-semibold tracking-[-0.01em]">{title}</h3>
      <p className="text-muted-foreground">{tagline}</p>
      <Image
        src={image}
        alt="FlowPilot home screen showing running automations and suggested tasks"
        width={1440}
        height={1080}
        className="mt-6 w-full rounded-md border"
      />
      <p className="mt-6 max-w-[68ch]">{description}</p>
      <ul className="marker:text-muted-foreground mt-4 grid list-disc gap-x-10 gap-y-1.5 pl-5 sm:grid-cols-2">
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="text-muted-foreground mt-5 text-sm">
        Built with {stack.join(', ')}.
      </p>
      <p className="mt-5 text-[15px]">
        The repository is private.{' '}
        <a href="#contact" className="text-link font-medium">
          Ask for a code walkthrough
        </a>{' '}
        and a live demo on a call.
      </p>
    </Section>
  );
};
