import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Block } from './Block';
import { getProjects, DEFAULT_PROJECTS, type Project } from '../admin/projectsStore';

const overlayClass = 'absolute inset-0 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]';
const FEATURED = 4;
const actionClass =
  'relative z-20 inline-flex items-center gap-1 font-display text-sm font-semibold transition-colors';

export function ProjectsSection() {
  // Start from defaults so server HTML and first client render match; apply admin edits after mount.
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('projects_show_all') === '1') setShowAll(true);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const refresh = () => setProjects(getProjects());
    refresh();
    window.addEventListener('projects-updated', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('projects-updated', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return (
    <Block id="projects" title="Projects">
      <div className="border-t border-[#141414]">
        {projects.map((project, idx) => {
          const casePath = project.slug ? `/projects/${project.slug}/` : '';
          return (
            <article
              key={project.slug ?? idx}
              className={`group relative border-b border-[#E5E2E2] py-7 sm:py-8 ${!showAll && idx >= FEATURED ? 'hidden' : ''}`}
            >
              {/* Whole-row click target: the details page when there is one, otherwise the repo */}
              {casePath ? (
                <Link to={casePath} className={overlayClass} aria-label={`${project.title} project details`} />
              ) : project.repo ? (
                <a href={project.repo} target="_blank" rel="noreferrer" className={overlayClass} aria-label={`${project.title} on GitHub`} />
              ) : null}

              <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#C8102E] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-200" />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 md:pl-5">
                <div className="md:col-span-4 min-w-0">
                  <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#141414] group-hover:text-[#C8102E] transition-colors break-words">
                    {project.title}
                  </h3>
                  <p className="font-display text-sm text-[#55555C] mt-1">{project.subtitle}</p>
                </div>
                <div className="md:col-span-8">
                  <p className="font-body text-[16px] sm:text-[17px] leading-relaxed text-[#141414]">{project.desc}</p>
                  <p className="font-display text-[13px] text-[#55555C] mt-3">{project.stack.join(', ')}</p>
                  <div className="flex items-center gap-5 mt-4">
                    {casePath && (
                      <Link to={casePath} className={`${actionClass} text-[#C8102E] hover:text-[#9E0B23]`}>
                        Details <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noreferrer" className={`${actionClass} text-[#141414] hover:text-[#C8102E]`}>
                        View repo <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {projects.length > FEATURED && (
        <button
          type="button"
          onClick={() => {
            const next = !showAll;
            setShowAll(next);
            try {
              sessionStorage.setItem('projects_show_all', next ? '1' : '0');
            } catch {
              // ignore
            }
          }}
          aria-expanded={showAll}
          className="mt-8 px-5 py-3 border border-[#C8102E] text-[#C8102E] font-display text-sm font-semibold hover:bg-[#C8102E] hover:text-white transition-colors"
        >
          {showAll ? 'Show fewer projects' : `Show all ${projects.length} projects`}
        </button>
      )}
    </Block>
  );
}
