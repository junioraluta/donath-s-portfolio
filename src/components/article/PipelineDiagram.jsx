import { ArrowDown, ArrowRight, ShieldCheck, Lightbulb } from 'lucide-react'
import { stages } from '../../data/dataPipelineArticle'

const PipelineDiagram = () => (
  <figure aria-label="Four stages turn raw data into better decisions">
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-x-12">
      <ol className="contents">
        {stages.map((stage, index) => (
          <li key={stage.id} className="relative">
            <a
              href={`#${stage.id}`}
              className="block h-full bg-white border border-gray-200 border-t-4 border-t-gold rounded-lg p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="block font-heading text-lg font-semibold text-navy">
                {index + 1}. {stage.name}
              </span>
              <span className="block text-body-sm text-dark/60 mb-3">{stage.glanceTagline || stage.tagline}</span>
              <span className="block text-body-sm text-dark/80 pb-4 mb-4 border-b border-gray-200">{stage.glance}</span>
              <span className="block text-xs text-dark/60 mb-1">Example tools</span>
              <span className="block text-body-sm font-semibold text-navy">{stage.glanceTools}</span>
            </a>
            {index < stages.length - 1 && (
              <ArrowRight size={24} className="hidden lg:block absolute top-1/2 -right-9 -translate-y-1/2 text-gold" aria-hidden="true" />
            )}
            <ArrowDown
              size={24}
              className={`absolute -bottom-8 left-1/2 -translate-x-1/2 text-gold ${index < stages.length - 1 ? 'lg:hidden' : ''}`}
              aria-hidden="true"
            />
          </li>
        ))}
      </ol>
      <div className="lg:order-last bg-navy text-white rounded-lg p-5 flex items-center justify-center gap-3 font-semibold">
        <Lightbulb size={22} className="text-gold shrink-0" aria-hidden="true" />
        Better decisions
      </div>
      <div className="lg:col-span-3 border-2 border-dashed border-gold/50 bg-white rounded-lg p-5 flex items-center justify-center gap-3 text-body-sm text-dark/80">
        <ShieldCheck size={22} className="text-navy shrink-0" aria-hidden="true" />
        Privacy, security and data quality checks apply at every stage
      </div>
    </div>
  </figure>
)

export default PipelineDiagram
