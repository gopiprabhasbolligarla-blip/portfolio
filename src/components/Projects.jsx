import React from 'react';
import { portfolioData } from '../data/portfolio';
import { FeaturedProjectCard, CompactProjectRow } from './ProjectCard';
import SectionReveal from './SectionReveal';

export default function Projects() {
  const { projects } = portfolioData;
  const featured = projects.find((p) => p.featured) || projects[0];
  const secondary = projects.filter((p) => p.id !== featured.id);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 lg:py-28 bg-[var(--bg)] transition-colors duration-200"
    >
      <div className="container-custom relative z-10">
        <SectionReveal className="mb-12">
          <h2 className="fluid-h2 font-heading font-extrabold text-[var(--text)]">
            Featured <span className="text-[var(--accent)]">Projects</span>
          </h2>
        </SectionReveal>

        <div className="space-y-8">
          {featured && <FeaturedProjectCard project={featured} />}

          {secondary.map((proj) => (
            <CompactProjectRow key={proj.id} project={proj} />
          ))}
        </div>
      </div>
    </section>
  );
}
