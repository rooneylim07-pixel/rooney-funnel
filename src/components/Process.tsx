import { MessageSquare, Map, Palette, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      description: 'We understand your goals, target audience, brand aesthetic, and unique business needs in deep diagnostic sessions.',
      icon: <MessageSquare className="w-6 h-6 text-violet-600" />,
    },
    {
      number: '02',
      title: 'Plan',
      description: 'We create a custom conversion strategy, map out user flows, and compile the wireframe blueprints for your project.',
      icon: <Map className="w-6 h-6 text-violet-600" />,
    },
    {
      number: '03',
      title: 'Design',
      description: 'We design high-fidelity layouts focused completely on premium user experiences, persuasive copy hook lines, and conversion.',
      icon: <Palette className="w-6 h-6 text-violet-600" />,
    },
    {
      number: '04',
      title: 'Launch',
      description: 'We thoroughly run speed optimizations, execute SEO checklists, test links, and launch your asset for maximum market impact.',
      icon: <Rocket className="w-6 h-6 text-violet-600" />,
    },
  ];

  return (
    <section id="process" className="py-24 bg-white overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="font-sans text-xs sm:text-sm font-bold tracking-widest text-violet-600 uppercase block">
            HOW WE PARTNER
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            My Process
          </h2>
          <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed font-normal">
            A simple and proven process to bring your project to life.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          
          {/* Desktop connecting dotted line */}
          <div className="hidden lg:block absolute top-1/2 left-16 right-16 h-0.5 border-t-2 border-dashed border-gray-200 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="flex flex-col items-center text-center space-y-6 group"
              >
                {/* Step Circle & Icon */}
                <div className="relative">
                  {/* Outer circle layout */}
                  <div className="w-20 h-20 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center shadow-md shadow-gray-50 group-hover:border-violet-600 group-hover:shadow-violet-100 transition-all duration-300 relative">
                    <div className="w-14 h-14 rounded-full bg-violet-50 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      {step.icon}
                    </div>
                  </div>
                  
                  {/* Step Badge with Gradient */}
                  <div className="absolute -top-1 -right-1 bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-serif italic font-extrabold text-xs w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                    {step.number}
                  </div>
                </div>

                {/* Text Description */}
                <div className="space-y-3 px-4">
                  <h3 className="font-sans font-bold text-xl text-gray-900 group-hover:text-violet-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-sans text-gray-500 text-sm sm:text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
