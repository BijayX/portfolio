import { Button } from '@/components/button';
import { Icons } from '@/components/icons';
import { paymentSystems, profileLinks } from '@/lib/data';

export const Intro = () => (
  <section id="top" className="scroll-mt-6 py-14 sm:pt-20 lg:pb-16">
    <h1>
      <span className="text-muted-foreground block text-base font-medium">
        Bijay Kumar Shrestha, full-stack developer
      </span>
      <span className="mt-4 block max-w-[19ch] text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.022em] sm:text-[3.25rem] lg:text-[3.75rem]">
        I build web and mobile products that take payments.
      </span>
    </h1>
    <p className="text-muted-foreground mt-6 max-w-[62ch] text-lg leading-8">
      Three years of production Laravel and React/Next.js work for Australian
      clients at UNO Technology: a rental marketplace, subscription apps on the
      App Store and Google Play, and the backends behind community platforms. I
      take features from database schema to deployed UI, test them, and support
      them in production.
    </p>

    <div className="mt-8 flex flex-wrap items-center gap-3">
      <Button size="lg" asChild>
        <a href="#contact">Get in touch</a>
      </Button>
      <Button size="lg" variant="outline" asChild>
        <a href={profileLinks.cv} download>
          <Icons.download className="mr-2 size-4" />
          Download CV
        </a>
      </Button>
      <a
        href={profileLinks.github}
        className="text-muted-foreground hover:text-foreground inline-flex h-11 items-center gap-2 px-2 text-[15px] font-medium"
      >
        <Icons.github className="size-[18px]" />
        GitHub
      </a>
      <a
        href={profileLinks.linkedin}
        className="text-muted-foreground hover:text-foreground inline-flex h-11 items-center gap-2 px-2 text-[15px] font-medium"
      >
        <Icons.linkedin className="size-[18px]" />
        LinkedIn
      </a>
    </div>

    <p className="text-muted-foreground mt-6 flex items-start gap-2.5 text-[15px]">
      <span
        aria-hidden="true"
        className="mt-[7px] size-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
      />
      Open to remote full-time roles and contract work. Based in Bhaktapur,
      Nepal (UTC+5:45), with overlap for Australian and European hours.
    </p>

    <div className="mt-14">
      <h2 className="text-[15px] font-semibold">
        Payment systems I have integrated in production
      </h2>
      <ul className="bg-border mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-md border md:grid-cols-5">
        {paymentSystems.map(({ name, kind }) => (
          <li key={name} className="bg-card px-4 py-3.5">
            <span className="block font-medium leading-6">{name}</span>
            <span className="text-muted-foreground block text-sm leading-5">
              {kind}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
