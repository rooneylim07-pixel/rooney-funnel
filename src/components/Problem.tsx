import { Target, Paintbrush, Filter, Clock, Gauge } from 'lucide-react';
import { motion } from 'motion/react';

export default function Problem() {
  const problems = [
    {
      id: 1,
      title: 'Low conversions',
      highlightText: 'and leads',
      description: 'Traffic lands on your page but leaves without taking action or buying.',
      icon: <Target className="w-8 h-8 text-violet-600" />,
    },
    {
      id: 2,
      title: 'Outdated design',
      highlightText: 'and poor UX',
      description: 'A layout that doesn\'t represent your brand premium or build instant trust.',
      icon: <Paintbrush className="w-8 h-8 text-violet-600" />,
    },
    {
      id: 3,
      title: 'Confusing funnel',
      highlightText: 'and no strategy',
      description: 'No clear next step for users, causing high drop-off rates.',
      icon: <Filter className="w-8 h-8 text-violet-600" />,
    },
    {
      id: 4,
      title: 'No automation',
      highlightText: 'wasting time',
      description: 'Doing manual follow-ups instead of letting systems handle booking & sales.',
      icon: <Clock className="w-8 h-8 text-violet-600" />,
    },
    {
      id: 5,
      title: 'Slow loading',
      highlightText: 'and poor SEO',
      description: 'Slow speeds hurt conversion rates and Google rankings.',
      icon: <Gauge className="w-8 h-8 text-violet-600" />,
    },
  ];

  return (
    <section id="problem" className="py-20 bg-gray-50/50 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs sm:text-sm font-bold tracking-widest text-violet-600 uppercase block">
            THE PROBLEM
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
            Your Website Might Be <br />
            <span className="text-violet-600 italic font-black">Costing You Customers.</span>
          </h2>
          <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed font-normal">
            Most websites are designed just to look pretty, not to sell. If your pages aren't converting visitors into leads and paying clients, they aren't assets—they are liabilities.
          </p>
        </div>

        {/* 5-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
          {problems.map((prob, index) => (
            <motion.div
              key={prob.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-violet-100 transition-all duration-300 flex flex-col justify-between h-full group"
            >
              <div className="space-y-6">
                {/* Icon box with soft background */}
                <div className="w-14 h-14 rounded-xl bg-violet-50 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-violet-100/70">
                  {prob.icon}
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-gray-900 text-base sm:text-lg leading-tight group-hover:text-violet-600 transition-colors">
                    {prob.title} <br />
                    <span className="text-violet-600 italic font-semibold">{prob.highlightText}</span>
                  </h3>
                  <p className="font-sans text-gray-500 text-xs sm:text-sm leading-relaxed">
                    {prob.description}
                  </p>
                </div>
              </div>

              {/* Number indicator at bottom */}
              <div className="pt-6 border-t border-gray-50 flex justify-between items-center text-gray-300 font-serif font-black italic text-lg group-hover:text-violet-200 transition-colors">
                <span>0{prob.id}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-violet-200 group-hover:bg-violet-500 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
