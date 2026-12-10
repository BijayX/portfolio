'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

import { Button } from '@/components/button';
import { Icons } from '@/components/icons';
import { projectsData } from '@/lib/data';

type TProject = (typeof projectsData)[number];
type TProps = {
  project: TProject;
  index: number;
  starsCount: number[];
};
const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * index,
    },
  }),
};

export const Project = ({ project, index, starsCount }: TProps) => {
  const { image, title, description, technologies, links } = project;

  return (
    <motion.div
      variants={fadeInAnimationVariants}
      initial="initial"
      whileInView="animate"
      viewport={{
        once: true,
      }}
      custom={index}
      className="bg-secondary flex flex-col items-center rounded p-5 text-center"
    >
      <div className="bg-muted w-fit rounded-full p-4">
        <Image src={image} alt={`${title} image`} width={32} height={32} />
      </div>
      <h3 className="my-2 text-lg font-medium">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
      <div className="my-3 flex flex-wrap justify-center gap-2">
        {technologies.map((tech) => (
          <span className="bg-muted rounded-full px-3 py-1 text-sm" key={tech}>
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-auto flex pt-2">
        {(links.preview as string) !== '#' && (
          <Button variant="outline" asChild className="mr-2 px-5">
            <a
              href={links.preview}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`live demo of ${title}`}
            >
              <Icons.preview className="mr-2 size-5" />
              {links.preview.includes('npmjs.com')
                ? 'View on npm'
                : 'Live demo'}
            </a>
          </Button>
        )}
        {(links.github as string) !== '#' ? (
          <Button variant="outline" asChild className="mr-2 px-5">
            <a href={links.github} aria-label="github">
              <Icons.githubOutline className="size-5" />
            </a>
          </Button>
        ) : (
          <Button variant="outline" asChild className="mr-2 px-5">
            <a href="#contact" aria-label={`request a ${title} demo`}>
              Private repo · Demo on request
            </a>
          </Button>
        )}
        {starsCount[index] > 100 && (
          <Button asChild className="px-5">
            <a href={links.github} aria-label="github">
              <Icons.star className="mr-2 size-5" />
              <span className="font-bold">{starsCount[index]}</span>
            </a>
          </Button>
        )}
      </div>
    </motion.div>
  );
};
