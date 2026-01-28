import React from 'react';
import ImageCard from './ImageCard';
import brand from "../../images/icon-brand-recognition.svg";
import records from "../../images/icon-detailed-records.svg";
import customize from "../../images/icon-fully-customizable.svg";

const SecondSection = () => {
  const features = [
    {
      icon: brand,
      title: "Brand Recognition",
      description: "Build trust with branded, memorable links that strengthen your identity.",
      number: "01"
    },
    {
      icon: records,
      title: "Detailed Analytics",
      description: "Track clicks, locations, and referrers with real-time insights.",
      number: "02"
    },
    {
      icon: customize,
      title: "Fully Customizable",
      description: "Create custom slugs, organize with tags, and set expiration dates.",
      number: "03"
    }
  ];

  return (
    <>
      {/* Features Section */}
      <section className="container-wide py-20 md:py-28">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-ocean-600 mb-3 tracking-wide uppercase">
            Features
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink-800 tracking-tight">
            Why choose Linkly?
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <ImageCard
              key={feature.number}
              url={feature.icon}
              heading={feature.title}
              text={feature.description}
              number={feature.number}
              delay={index * 100}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="container-wide py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '10M+', label: 'Links created' },
            { value: '500K+', label: 'Active users' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '180+', label: 'Countries' }
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-ink-50/50 hover:bg-ink-50 transition-colors"
            >
              <p className="text-2xl md:text-3xl font-semibold text-ink-800 tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-ink-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-wide py-16 md:py-20">
        <div className="relative overflow-hidden bg-ink-800 rounded-3xl p-8 md:p-12 lg:p-16">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-ocean-500/20 to-purple-500/20 blur-3xl rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-ocean-500/10 to-transparent blur-2xl rounded-full transform -translate-x-1/2 translate-y-1/2"></div>

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                Ready to get started?
              </h2>
              <p className="mt-2 text-ink-400 max-w-md">
                Join thousands of marketers and developers using Linkly to grow their audience.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="btn btn-lg bg-white text-ink-800 hover:bg-ink-50 hover:-translate-y-px active:translate-y-0 transition-all">
                Start for free
              </button>
              <button className="btn btn-lg bg-ink-700 text-white hover:bg-ink-600 hover:-translate-y-px active:translate-y-0 transition-all">
                Contact sales
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default SecondSection