import { Section } from '@/components/section';
import { services, workProcess } from '@/lib/data';

export const About = () => (
  <Section id="about" title="About">
    <div className="max-w-[66ch] space-y-4">
      <p>
        I&apos;m Bijay, a full-stack developer in Nepal. Most of my work is for
        Australian businesses, and the parts I&apos;m trusted with are the ones
        that handle money and have to be right: marketplace payouts,
        subscriptions, refunds and in-app purchase receipts.
      </p>
      <p>
        Outside client work I build my own products, FlowPilot and Urja, and
        maintain two open-source payment SDKs. I write tested, readable code
        that the next developer can pick up, and I keep clients and teams
        informed in writing.
      </p>
    </div>

    <h3 className="mt-10 font-semibold">What I can help with</h3>
    <dl className="mt-3 grid gap-x-10 gap-y-5 sm:grid-cols-2">
      {services.map(({ title, description }) => (
        <div key={title}>
          <dt className="font-medium">{title}</dt>
          <dd className="text-muted-foreground mt-1">{description}</dd>
        </div>
      ))}
    </dl>

    <h3 className="mt-10 font-semibold">How I work</h3>
    <ul className="marker:text-muted-foreground mt-3 list-disc space-y-1.5 pl-5">
      {workProcess.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </Section>
);
