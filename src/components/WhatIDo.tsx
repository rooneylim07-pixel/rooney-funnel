import { LayoutTemplate, Laptop, Sliders, Cpu, PenTool, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhatIDo() {
  const services = [
    {
      title: 'Landing Page Design',
      description: 'High-converting landing pages that turn cold visitors into qualified leads and direct sales.',
      details: ['A/B testing layouts', 'Responsive design', 'Speed optimization'],
      icon: <LayoutTemplate className="w-6 h-6 text-violet-600" />,
    },
    {
      title: 'Website Design',
      description: 'Modern, responsive websites that fully represent your brand authority and build trust.',
      details: ['Interactive elements', 'SEO structural setup', 'Custom branding styling'],
      icon: <Laptop className="w-6 h-6 text-violet-600" />,
    },
    {
      title: 'Sales Funnel',
      description: 'Strategic funnels designed to guide your audience seamlessly from awareness to checkout.',
      details: ['Lead magnet delivery', 'Upsell & Downsell pages', 'Checkout integration'],
      icon: <Sliders className="w-6 h-6 text-violet-600" />,
    },
    {
      title: 'Automation Setup',
      description: 'Smart triggers and workflows to save time, nurture leads automatically, and lift conversions.',
      details: ['Email sequences', 'CRM integrations', 'Auto-booking calendars'],
      icon: <Cpu className="w-6 h-6 text-violet-600" />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="font-sans text-xs sm:text-sm font-bold tracking-widest text-violet-600 uppercase block">
            OUR CAPABILITIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            What I Do
          </h2>
          <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed font-normal">
            End-to-end solutions to help your business attract, engage, and convert more customers.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-violet-100 transition-all duration-300 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
            >
              {/* Top Accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-violet-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="space-y-6">
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center transition-all duration-300 group-hover:bg-violet-600 group-hover:text-white">
                  <div className="group-hover:scale-110 group-hover:text-white transition-all">
                    {service.icon}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-sans font-bold text-gray-900 text-xl leading-snug group-hover:text-violet-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-sans text-gray-500 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Bullet list of details */}
              <div className="mt-8 pt-6 border-t border-gray-50">
                <ul className="space-y-2">
                  {service.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-center space-x-2 text-xs sm:text-sm font-sans text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
