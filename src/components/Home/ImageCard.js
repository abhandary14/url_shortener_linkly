import React from 'react'

const ImageCard = ({ url, heading, text, number, delay = 0 }) => {
  return (
    <div
      className="card card-elevated p-6 group relative overflow-hidden animate-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Number indicator */}
      <span className="absolute top-4 right-4 text-xs font-medium text-ink-300 bg-ink-50 px-2 py-1 rounded-md">
        {number}
      </span>

      {/* Icon */}
      <div className="w-12 h-12 bg-ink-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-ink-800 group-hover:scale-105 transition-all duration-300">
        <img
          src={url}
          alt=""
          className="w-6 h-6 opacity-60 group-hover:opacity-100 group-hover:brightness-0 group-hover:invert transition-all duration-300"
        />
      </div>

      {/* Content */}
      <h3 className="text-lg font-semibold text-ink-800 mb-2 group-hover:text-ocean-600 transition-colors">
        {heading}
      </h3>
      <p className="text-ink-500 text-sm leading-relaxed">
        {text}
      </p>

      {/* Learn more link */}
      <div className="mt-4 pt-4 border-t border-ink-100">
        <button className="text-sm font-medium text-ink-600 hover:text-ink-800 transition-colors flex items-center gap-1 group/link">
          Learn more
          <svg
            className="w-4 h-4 transition-transform group-hover/link:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default ImageCard