import { Link } from 'react-router-dom'
import { motion, useScroll } from 'framer-motion'
import { ArrowLeft, Check, MapPin } from 'lucide-react'
import SEO from '../components/SEO'
import CategoryBadge from '../components/ui/CategoryBadge'
import Button from '../components/ui/Button'
import FadeIn from '../components/motion/FadeIn'
import PipelineCover from '../components/article/PipelineCover'
import PipelineDiagram from '../components/article/PipelineDiagram'
import StageIllustration from '../components/article/StageIllustration'
import { article, introduction, audience, stages, caseStudy, conclusion } from '../data/dataPipelineArticle'

const Rich = ({ text }) =>
  text.split('**').map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-navy">{part}</strong> : part))

const BulletList = ({ items, ordered }) => {
  const List = ordered ? 'ol' : 'ul'
  return (
    <List className="space-y-3">
      {items.map((item, i) => (
        <li key={item} className="flex items-start gap-3 text-body-sm text-dark/80">
          {ordered ? (
            <span className="w-5 shrink-0 font-semibold text-navy" aria-hidden="true">{i + 1}.</span>
          ) : (
            <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" aria-hidden="true" />
          )}
          <span className="min-w-0"><Rich text={item} /></span>
        </li>
      ))}
    </List>
  )
}

const Stage = ({ stage, number }) => (
  <section id={stage.id} className="scroll-mt-24">
    <p className="text-body-sm uppercase tracking-widest text-gold font-medium mb-2">Stage {number}</p>
    <h2 className="text-section-heading text-dark mb-4">
      {stage.name} <span className="block text-xl md:text-2xl font-normal text-dark/60">{stage.tagline}</span>
    </h2>
    <p className="text-body text-dark/80 mb-8">{stage.intro}</p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <div className="border border-gray-200 rounded-lg p-6">
        <h3 className="font-heading text-lg font-semibold mb-4">{stage.listTitle}</h3>
        <BulletList items={stage.list} ordered={stage.ordered} />
      </div>
      <div className="border border-gray-200 rounded-lg p-6">
        <h3 className="font-heading text-lg font-semibold mb-4">Example tools</h3>
        <BulletList items={stage.tools} />
      </div>
    </div>

    <FadeIn>
      <div className="bg-navy rounded-lg p-6 md:p-8 mb-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
        <StageIllustration stage={stage.id} />
        <div>
          <h3 className="flex items-center gap-2 font-body text-body-sm font-semibold text-gold mb-3">
            <MapPin size={18} aria-hidden="true" /> Real-life example
          </h3>
          <p className="text-body text-white/85 first-letter:uppercase">{stage.example}</p>
        </div>
      </div>
    </FadeIn>

    <div className="bg-gray-light rounded-lg p-6">
      <h3 className="font-heading text-lg font-semibold mb-4">Good practice</h3>
      <ul className="space-y-3">
        {stage.practice.map((item) => (
          <li key={item} className="flex items-start gap-3 text-body-sm text-dark/80">
            <Check size={18} className="text-navy shrink-0 mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

// One table: rows on desktop, stacked cards on phones. Explicit roles keep
// table semantics when CSS changes the display type.
const cellClass = 'block md:table-cell md:align-top md:p-5 text-body-sm text-dark/80'
const CaseStudyTable = () => (
  <table role="table" className="block md:table w-full text-left md:border md:border-gray-200">
    <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
      <tr role="row" className="bg-navy text-white text-body-sm">
        {['Stage', 'What the company does', 'Example tools'].map((heading) => (
          <th key={heading} role="columnheader" scope="col" className="p-5 font-semibold">{heading}</th>
        ))}
      </tr>
    </thead>
    <tbody role="rowgroup" className="block md:table-row-group space-y-4">
      {caseStudy.rows.map((row, i) => (
        <tr key={row.stage} role="row" className="block md:table-row p-5 bg-white border border-gray-200 rounded-lg md:rounded-none">
          <th role="rowheader" scope="row" className="block md:table-cell md:align-top md:p-5 mb-3 font-heading text-lg md:text-base font-semibold text-navy whitespace-nowrap">
            <span className="text-gold mr-2" aria-hidden="true">{i + 1}</span>{row.stage}
          </th>
          <td role="cell" className={`${cellClass} mb-4`}>
            <span className="block md:hidden text-xs font-semibold text-dark/60 mb-1" aria-hidden="true">What the company does</span>
            {row.action}
          </td>
          <td role="cell" className={cellClass}>
            <span className="block md:hidden text-xs font-semibold text-dark/60 mb-1" aria-hidden="true">Example tools</span>
            {row.tools}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
)

const maxDays = Math.max(...caseStudy.daysToFill.map((d) => d.days))
const DaysToFillChart = () => (
  <figure className="bg-white border border-gray-200 rounded-lg p-6">
    <figcaption className="text-body-sm font-semibold text-dark mb-5">
      Days to fill a vacancy <span className="font-normal text-dark/60">(illustrative figures)</span>
    </figcaption>
    <dl className="space-y-4">
      {caseStudy.daysToFill.map(({ sector, days }) => (
        <div key={sector}>
          <dt className="text-body-sm text-dark/80 mb-1">{sector}</dt>
          <dd className="flex items-center gap-3">
            {/* 5rem is reserved for the value label */}
            <div className="h-5 rounded-r bg-navy" style={{ width: `calc((100% - 5rem) * ${days / maxDays})` }} />
            <span className="whitespace-nowrap text-body-sm font-semibold text-dark">{days} days</span>
          </dd>
        </div>
      ))}
    </dl>
  </figure>
)

const DataPipelineArticle = () => {
  const { scrollYProgress } = useScroll()

  return (
    <>
      <SEO title={`${article.title} | Donath John`} description={article.summary} />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold origin-left z-[60]"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      <article>
        <header className="bg-navy section-md">
          <div className="container-main">
            <Link to="/insights" className="inline-flex items-center gap-2 text-body-sm text-white/75 hover:text-gold transition-colors mb-8">
              <ArrowLeft size={16} aria-hidden="true" /> All insights
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="inline-block bg-white rounded-full mb-5"><CategoryBadge category={article.category} /></span>
                <h1 className="text-page-heading text-white mb-3">{article.title}</h1>
                <p className="font-heading text-xl text-gold mb-5">{article.subtitle}</p>
                <p className="text-body-lg text-white/80 mb-6">{article.summary}</p>
                <p className="text-body-sm text-white/70">
                  Donath John · <time dateTime={article.dateTime}>{article.date}</time>
                </p>
              </div>
              <PipelineCover className="rounded-lg border border-white/15 shadow-2xl" />
            </div>
          </div>
        </header>

        <section className="section-md bg-white">
          <div className="container-main">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-section-heading mb-6">Introduction</h2>
              <div className="space-y-5 text-body-lg text-dark/80">
                {introduction.map((text) => <p key={text}><Rich text={text} /></p>)}
              </div>
              <p className="mt-8 border-l-4 border-gold bg-gray-light rounded-r-lg p-6 text-body text-dark/80">
                <Rich text={audience} />
              </p>
            </div>
          </div>
        </section>

        <section className="section-md bg-gray-light bg-dot-pattern">
          <div className="container-main">
            <h2 className="text-section-heading mb-4">The pipeline at a glance</h2>
            <p className="text-body text-dark/80 max-w-3xl mb-10">
              Data moves in one direction through four stages, with privacy and security checks around all of them.
            </p>
            <PipelineDiagram />
            <p className="text-body-sm text-dark/70 max-w-3xl mt-8">
              Follow the arrows: each stage hands its output to the next, and the last one ends in a decision. The
              sections below explain each stage with example tools and Tanzanian examples.
            </p>
          </div>
        </section>

        <div className="section-md bg-white">
          <div className="container-main lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16">
            <nav aria-label="Article stages" className="hidden lg:block">
              <ol className="sticky top-28 border-l-2 border-gold/30 space-y-4 pl-5">
                {stages.map((stage, i) => (
                  <li key={stage.id}>
                    <a href={`#${stage.id}`} className="text-body-sm font-medium text-dark/70 hover:text-navy">
                      {i + 1}. {stage.name}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="space-y-20">
              {stages.map((stage, i) => <Stage key={stage.id} stage={stage} number={i + 1} />)}
            </div>
          </div>
        </div>

        <section className="section-md bg-gray-light">
          <div className="container-main">
            <h2 className="text-section-heading mb-4">{caseStudy.title}</h2>
            <p className="text-body text-dark/80 max-w-3xl mb-10">{caseStudy.intro}</p>
            <CaseStudyTable />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-10">
              <DaysToFillChart />
              <p className="text-body text-dark/80"><Rich text={caseStudy.outcome} /></p>
            </div>
          </div>
        </section>

        <section className="section-md bg-white">
          <div className="container-main">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-section-heading mb-6">Conclusion</h2>
              <div className="space-y-5 text-body-lg text-dark/80 mb-10">
                {conclusion.map((text) => <p key={text}><Rich text={text} /></p>)}
              </div>
              <Button variant="secondary" href="/insights">Back to Insights</Button>
            </div>
          </div>
        </section>
      </article>
    </>
  )
}

export default DataPipelineArticle
