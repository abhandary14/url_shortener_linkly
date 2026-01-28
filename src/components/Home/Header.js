import React from 'react'
import img from "../../images/illustration-working.svg";

const Header = () => {
  return (
    <section className="container-wide py-16 md:py-24 lg:py-32 relative">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none"></div>

      <div className="relative flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left max-w-xl lg:max-w-none">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 bg-ocean-50 border border-ocean-200 rounded-full text-ocean-600 text-sm font-medium animate-fade-up">
            <span className="w-1.5 h-1.5 bg-ocean-500 rounded-full"></span>
            Free to use, forever
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-display font-semibold text-ink-800 tracking-tight text-balance animate-fade-up stagger-1">
            Make every link
            <br />
            <span className="text-ink-400">count</span>
          </h1>

          <p className="mt-6 text-lg text-ink-500 leading-relaxed max-w-md mx-auto lg:mx-0 text-pretty animate-fade-up stagger-2">
            Create short, branded links in seconds. Track performance with detailed analytics and grow your audience.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-fade-up stagger-3">
            <button className="btn btn-primary btn-lg group">
              Get started — it's free
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button className="btn btn-secondary btn-lg">
              See how it works
            </button>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-fade-up stagger-4">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-white bg-ink-200"
                  style={{ backgroundColor: ['#dbeafe', '#fce7f3', '#d1fae5', '#fef3c7'][i] }}
                />
              ))}
            </div>
            <p className="text-sm text-ink-500">
              <span className="font-semibold text-ink-700">2,000+</span> users already joined
            </p>
          </div>
        </div>

        {/* Illustration */}
        <div className="flex-1 flex justify-center lg:justify-end animate-fade-up stagger-2">
          <div className="relative">
            {/* Subtle glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-ocean-200/20 via-transparent to-purple-200/20 blur-3xl rounded-3xl"></div>
            <img
              src={img}
              alt="Working illustration"
              className="relative w-full max-w-sm lg:max-w-md xl:max-w-lg"
            />
          </div>
        </div>

      </div>
    </section>
  )
}

export default Header