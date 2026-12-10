import { Section } from '@/components/section';
import { skills } from '@/lib/data';

export const Skills = () => (
  <Section id="skills" title="Skills">
    <dl className="border-b">
      {skills.map(({ group, items }) => (
        <div
          key={group}
          className="grid gap-x-6 gap-y-1 border-t py-3.5 sm:grid-cols-[150px_minmax(0,1fr)]"
        >
          <dt className="font-medium">{group}</dt>
          <dd className="text-muted-foreground">{items}</dd>
        </div>
      ))}
    </dl>
  </Section>
);
