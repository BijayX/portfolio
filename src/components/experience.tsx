import { Section } from '@/components/section';
import { experience } from '@/lib/data';

const DatedRows = ({
  rows,
}: {
  rows: readonly { years: string; text: string }[];
}) => (
  <dl className="mt-3 grid grid-cols-[96px_minmax(0,1fr)] gap-x-4 gap-y-2 sm:grid-cols-[120px_minmax(0,1fr)]">
    {rows.map((row) => (
      <div key={row.text} className="contents">
        <dt className="text-muted-foreground text-[15px] tabular-nums">
          {row.years}
        </dt>
        <dd>{row.text}</dd>
      </div>
    ))}
  </dl>
);

export const Experience = () => (
  <Section id="experience" title="Experience">
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 className="text-lg font-semibold">
        {experience.role}, {experience.company}
      </h3>
      <span className="text-muted-foreground text-sm tabular-nums">
        {experience.years}
      </span>
    </div>
    <p className="text-muted-foreground text-[15px]">{experience.location}</p>
    <p className="mt-3">{experience.progression}</p>
    <ul className="marker:text-muted-foreground mt-4 max-w-[70ch] list-disc space-y-2 pl-5">
      {experience.points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>

    <h3 className="mt-10 font-semibold">Before UNO</h3>
    <DatedRows rows={experience.earlier} />

    <h3 className="mt-8 font-semibold">Education</h3>
    <DatedRows rows={experience.education} />
  </Section>
);
