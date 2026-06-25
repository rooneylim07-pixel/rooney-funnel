import { motion } from 'motion/react';

export default function Tools() {
  const tools = [
    {
      name: 'WordPress',
      logo: (
        <svg className="w-8 h-8 text-[#21759b]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.158 12.786l-2.698 7.83c2.312.617 4.745.205 6.745-1.127l-4.047-6.703zm-1.874-1.28l1.96-5.495c-1.205-.333-2.482-.128-3.528.564l1.568 4.93zm5.625.56l3.305 6.028c1.393-2.006 1.95-4.52 1.543-6.938L15.91 12.066zm-7.616-.547l-3.32-9.288c-1.393 2.015-1.94 4.54-1.528 6.96L8.293 11.52zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22c-5.514 0-10-4.486-10-10S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
        </svg>
      )
    },
    {
      name: 'Elementor',
      logo: (
        <svg className="w-8 h-8 text-[#92003B]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4 17h-2V7h2v10zm-3 0h-2V7h2v10zm-3 0H8V7h2v10z" />
        </svg>
      )
    },
    {
      name: 'Webflow',
      logo: (
        <svg className="w-8 h-8 text-[#4353FF]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.847 6.136h-2.072c-.172 0-.295.093-.369.281l-2.017 5.161-1.636-5.161c-.056-.188-.179-.281-.369-.281h-2.071c-.172 0-.295.093-.369.281l-1.996 5.161-1.657-5.161C6.236 6.23 6.113 6.136 5.94 6.136H3.344c-.21 0-.348.156-.312.35l3.298 10.37c.056.188.179.281.369.281h2.155c.172 0 .295-.093.369-.281l1.996-5.161 1.615 5.161c.056.188.179.281.369.281h2.155c.172 0 .295-.093.369-.281l3.32-10.37c.035-.194-.103-.35-.313-.35z" />
        </svg>
      )
    },
    {
      name: 'ClickFunnels',
      logo: (
        <svg className="w-8 h-8 text-[#1E90FF]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.3 8.3c-.6-.7-1.5-1.1-2.4-1.1H4.1c-.9 0-1.8.4-2.4 1.1-.6.7-.8 1.6-.6 2.5l1.6 7.4c.3 1.2 1.3 2 2.5 2h13.6c1.2 0 2.2-.8 2.5-2l1.6-7.4c.2-.9 0-1.8-.6-2.5zM12 18.2c-2.3 0-4.2-1.9-4.2-4.2s1.9-4.2 4.2-4.2 4.2 1.9 4.2 4.2-1.9 4.2-4.2 4.2z" />
        </svg>
      )
    },
    {
      name: 'GoHighLevel',
      logo: (
        <svg className="w-8 h-8 text-[#2A5C91]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm1 14h-2v-4H9V9h4v7z" />
        </svg>
      )
    },
    {
      name: 'Zapier',
      logo: (
        <svg className="w-8 h-8 text-[#FF4A00]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1.758 14.155H10.24l-1.077 3.51H6l4.636-12.83h2.728l4.636 12.83h-3.164l-1.078-3.51zm-.654-2.144L12 8.356l-1.104 3.655h2.208z" />
        </svg>
      )
    },
    {
      name: 'Mailchimp',
      logo: (
        <svg className="w-8 h-8 text-[#FFE01B]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm1.9 14.9c-.3.4-.7.6-1.1.7-.5.1-1-.1-1.3-.4l-.8-.8c-.3-.3-.8-.3-1.1 0l-.8.8c-.3.3-.8.5-1.3.4-.4-.1-.8-.3-1.1-.7-.4-.5-.4-1.2 0-1.7l1.3-1.3c.3-.3.3-.8 0-1.1L6.5 9c-.4-.5-.4-1.2 0-1.7.3-.4.7-.6 1.1-.7.5-.1 1 .1 1.3.4l.8.8c.3.3.8.3 1.1 0l.8-.8c.3-.3.8-.5 1.3-.4.4.1.8.3 1.1.7.4.5.4 1.2 0 1.7l-1.3 1.3c-.3.3-.3.8 0 1.1l1.3 1.3c.4.4.4 1.1 0 1.6z" />
        </svg>
      )
    },
    {
      name: 'WooCommerce',
      logo: (
        <svg className="w-8 h-8 text-[#96588A]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.5 16.5l-2.25 1.5L12 15l-2.25 3-2.25-1.5L9 12l-1.5-2.25 2.25-1.5L12 10.5l2.25-2.25 2.25 1.5L15 12l1.5 4.5z" />
        </svg>
      )
    }
  ];

  return (
    <section id="tools" className="py-20 bg-violet-600 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-12">
        
        {/* Title */}
        <div className="space-y-3">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Tools &amp; Automations I Work With
          </h2>
          <p className="font-sans text-violet-100 text-sm sm:text-base max-w-xl mx-auto">
            Seamless integration with industry-leading applications to build intelligent, self-operating sales ecosystems.
          </p>
        </div>

        {/* Tools badges row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6 justify-center">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white hover:bg-violet-50 rounded-2xl p-5 shadow-lg flex flex-col items-center justify-center space-y-3 group cursor-pointer transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Logo box */}
              <div className="transition-transform duration-300 group-hover:scale-110">
                {tool.logo}
              </div>
              {/* Tool label */}
              <span className="font-sans font-bold text-xs text-gray-800 group-hover:text-violet-600 transition-colors">
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
