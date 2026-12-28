import React from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { ArrowDown, ArrowLeft, ArrowRight, Github, Mail } from 'lucide-react';
import { getProjectPage } from '../content/projectPages';
import { MAILTO } from '../site';
import { Footer } from './Footer';
import { SiteHeader } from './SiteHeader';
import '../../styles/fonts.css';

const bullet = 'font-body text-ink text-[17px] leading-relaxed';
const h2 = 'font-display font-bold text-xl tracking-tight text-brand mb-4 pb-3 border-b-2 border-brand inline-block';

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mb-8 sm:mb-10">
      <h2 className={h2}>{title}</h2>
      <ul className="space-y-3 list-disc pl-5 marker:text-brand">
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
      <h2 className={h2}>Overview</h2>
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
            <div className="flex-1 bg-surface border border-line p-4">
              <div className="font-display font-semibold text-sm text-ink mb-1">{n.title}</div>
              <div className="font-body text-[13px] leading-relaxed text-body-muted">{n.detail}</div>
            </div>
            {flow && i < nodes.length - 1 && (
              <div aria-hidden="true" className="flex items-center justify-center py-1.5 md:py-0 md:px-1.5 text-brand">
                <ArrowDown className="w-4 h-4 md:hidden" />
                <ArrowRight className="w-4 h-4 hidden md:block" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <figcaption className="mt-3 font-display text-xs text-body-muted">{caption}</figcaption>
    </figure>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const page = getProjectPage(slug);
  if (!page) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 sm:px-8 pt-8 pb-16 sm:pt-12 sm:pb-24">
        <Link
          to={{ pathname: '/', hash: '#projects' }}
          className="inline-flex items-center gap-2 font-display text-sm font-medium text-body-muted hover:text-brand transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          All projects
        </Link>

        <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.03em] leading-none text-brand mb-4">{page.title}</h1>
        <div className="w-16 h-[4px] bg-brand mb-5" />
        <p className="font-body text-lg sm:text-xl text-body-muted leading-snug mb-6">{page.tagline}</p>

        <p className="font-display text-sm text-brand font-medium mb-10">{page.stack.join(', ')}</p>

        <Overview items={page.overview} />
        {page.figure && <Figure figure={page.figure} />}
        <Section title="Goal" items={page.goal} />
        <Section title="Hardware & stack" items={page.hardware} />
        <Section title="What I built" items={page.built} />
        {page.howItWorks && <Section title="How it works" items={page.howItWorks} />}
        {page.examples && <Section title="Example commands" items={page.examples} />}
        {page.outcome && <Section title="Status" items={page.outcome} />}

        <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-line">
          {page.repo && (
            <a
              href={page.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-brand text-white font-display text-sm font-semibold hover:bg-brand-deep transition-colors"
            >
              <Github className="w-4 h-4" />
              {page.title} on GitHub
            </a>
          )}
          <a
            href={MAILTO}
            className="inline-flex items-center gap-2 px-5 py-3 bg-brand text-white font-display text-sm font-semibold hover:bg-brand-deep transition-colors"
          >
            <Mail className="w-4 h-4" />
            Hire me
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="font-display text-sm font-medium text-body-muted underline underline-offset-4 hover:text-brand transition-colors"
          >
            Vedant Sutariya résumé (PDF)
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
