import React from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { ArrowDown, ArrowLeft, ArrowRight, Github, Mail } from 'lucide-react';
import { getProjectPage } from '../content/projectPages';
import { MAILTO } from '../site';
import { Footer } from './Footer';

const bullet = 'font-body text-[#F4F4F5]/90 text-base leading-relaxed';

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mb-8 sm:mb-10">
      <h2 className="font-heading uppercase text-sm tracking-widest text-[#E03C45] mb-3">{title}</h2>
      <ul className="space-y-3 list-disc pl-5 marker:text-[#E03C45]">
        {items.map((t, i) => (
          <li key={i} className={bullet}>{t}</li>
        ))}
      </ul>
    </section>
  );
}

function Overview({ items }: { items: string[] }) {
  return (
    <section className="mb-8 sm:mb-10">
      <h2 className="font-heading uppercase text-sm tracking-widest text-[#E03C45] mb-3">Overview</h2>
      <div className="space-y-4">
        {items.map((t, i) => (
          <p key={i} className={bullet}>{t}</p>
        ))}
      </div>
    </section>
  );
}

type FigureData = NonNullable<ReturnType<typeof getProjectPage>>['figure'];

function Figure({ figure }: { figure: NonNullable<FigureData> }) {
  const { nodes, flow, caption } = figure;
  return (
    <figure className="mb-8 sm:mb-10">
      <div className={flow ? 'flex flex-col md:flex-row md:items-stretch' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
        {nodes.map((n, i) => (
          <React.Fragment key={n.title}>
            <div className="flex-1 bg-[#141417] border border-[#27272C] rounded-xl p-4">
              <div className="font-heading text-sm text-[#F4F4F5] mb-1">{n.title}</div>
              <div className="font-body text-xs leading-relaxed text-[#6B7280]">{n.detail}</div>
            </div>
            {flow && i < nodes.length - 1 && (
              <div aria-hidden="true" className="flex items-center justify-center py-1.5 md:py-0 md:px-1.5 text-[#E03C45]">
                <ArrowDown className="w-4 h-4 md:hidden" />
                <ArrowRight className="w-4 h-4 hidden md:block" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <figcaption className="mt-3 font-label text-xs text-[#6B7280]">{caption}</figcaption>
    </figure>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const page = getProjectPage(slug);
  if (!page) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-[#0C0C0E] text-[#F4F4F5]">
      <main className="container mx-auto px-4 sm:px-6 max-w-3xl pt-8 pb-16 sm:pt-12 sm:pb-24">
        <Link
          to={{ pathname: '/', hash: '#projects' }}
          className="inline-flex items-center gap-2 font-label text-xs text-[#6B7280] hover:text-[#E03C45] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All projects · Vedant Sutariya
        </Link>

        <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#F4F4F5] tracking-tight mb-3">{page.title}</h1>
        <p className="font-heading text-[#E03C45] text-sm sm:text-base mb-8">{page.tagline}</p>

        <div className="flex flex-wrap gap-2 mb-10">
          {page.stack.map((t) => (
            <span key={t} className="font-label text-xs text-[#6B7280] border border-[#27272C] bg-[#141417] px-3 py-1 rounded-md">
              {t}
            </span>
          ))}
        </div>

        <Overview items={page.overview} />
        {page.figure && <Figure figure={page.figure} />}
        <Section title="Goal" items={page.goal} />
        <Section title="Hardware & stack" items={page.hardware} />
        <Section title="What I built" items={page.built} />
        {page.howItWorks && <Section title="How it works" items={page.howItWorks} />}
        {page.examples && <Section title="Example commands" items={page.examples} />}
        {page.outcome && <Section title="Status" items={page.outcome} />}

        <div className="flex flex-wrap gap-3 pt-4 border-t border-[#27272C]">
          {page.repo && (
            <a
              href={page.repo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-[#E03C45] text-[#0C0C0E] font-label text-sm font-semibold rounded-md hover:bg-[#C42B35] transition-colors"
            >
              <Github className="w-4 h-4" />
              {page.title} on GitHub
            </a>
          )}
          <a
            href={MAILTO}
            className="flex items-center gap-2 px-4 py-2.5 border border-[#E03C45] text-[#E03C45] font-label text-sm rounded-md hover:bg-[#E03C45]/10 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Hire me
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 border border-[#27272C] text-[#6B7280] hover:text-[#E03C45] hover:border-[#E03C45] font-label text-sm rounded-md transition-colors"
          >
            Vedant Sutariya résumé (PDF)
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
