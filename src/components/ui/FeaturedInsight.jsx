import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import CategoryBadge from './CategoryBadge'

const FeaturedInsight = ({ title, description, category, date, href, cover }) => {
  return (
    <article className="relative group bg-navy rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-2 hover:shadow-xl transition-shadow duration-300">
      {cover}
      <div className="p-6 md:p-10 self-center">
        <div className="mb-5">
          <span className="inline-block bg-white rounded-full"><CategoryBadge category={category} /></span>
        </div>
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
          {/* after:inset-0 makes the whole card clickable */}
          <Link to={href} className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            {title}
          </Link>
        </h2>
        <p className="text-body text-white/75 mb-6">
          {description}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 text-body-sm">
          <span className="text-white/70">{date}</span>
          <span className="inline-flex items-center gap-2 text-gold font-medium" aria-hidden="true">
            Read article
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </article>
  )
}

export default FeaturedInsight
