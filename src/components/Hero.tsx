import { ArrowRight, ArrowUpRight, Facebook, MessageCircle, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
  // Use the exact generated image path
  const rooneyImgUrl = "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d40f1257ee1fdf5151746.png";

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-violet-50/30 via-white to-white">
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-violet-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute -top-10 right-0 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <span className="inline-block font-sans text-lg font-semibold text-gray-800 tracking-wide">
                Hi, I'm <span className="text-violet-600 font-serif italic font-bold">Rooney</span>
              </span>
              
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight">
                I Design <br />
                <span className="text-gray-900 relative">High-Converting</span> <br />
                <span className="text-violet-600 font-extrabold italic relative inline-block">
                  Websites
                  <svg className="absolute -bottom-2 left-0 w-full h-2 text-violet-300" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,7 C30,2 70,2 100,7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="text-gray-900"> &amp; </span>
                <span className="text-violet-600 font-extrabold italic relative inline-block">
                  Funnels
                  <svg className="absolute -bottom-2 left-0 w-full h-2 text-violet-300" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,7 C30,2 70,2 100,7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-sans text-gray-600 text-lg md:text-xl max-w-xl leading-relaxed font-normal"
            >
              I help coaches, consultants and online businesses turn visitors into customers with strategic design and smart automation.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
            >
              <button
                onClick={() => window.open('https://www.facebook.com/enhui.lim.37', '_blank')}
                className="bg-violet-600 hover:bg-violet-700 text-white font-sans font-semibold px-8 py-4 rounded-full shadow-lg shadow-violet-200 hover:shadow-violet-300 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer w-full sm:w-auto justify-center group"
              >
                <span>Let's Work Together</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onScrollTo('portfolio')}
                className="border-2 border-violet-600 text-violet-600 hover:bg-violet-50 font-sans font-semibold px-8 py-3.5 rounded-full transition-all duration-300 transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer w-full sm:w-auto justify-center group"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-4 flex items-center space-x-5"
            >
              <a
                href="https://www.facebook.com/enhui.lim.37"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-gray-100 bg-white hover:bg-violet-50 hover:text-violet-600 hover:border-violet-200 transition-all text-gray-500 shadow-sm"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://api.whatsapp.com/send/?phone=60103931613&text=Hi+Rooney%21+I+came+across+your+work+and+I%27d+love+to+learn+more+about+your+landing+page+services.&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-gray-100 bg-white hover:bg-violet-50 hover:text-violet-600 hover:border-violet-200 transition-all text-gray-500 shadow-sm flex items-center justify-center"
                aria-label="WhatsApp"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.008c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
              <a
                href="mailto:rooneylim07@gmail.com?subject=Landing%20Page%20Project%20Inquiry&body=Hi%20Rooney,%0A%0AI'd%20love%20to%20work%20with%20you.%0A%0AHere%20are%20my%20details:%0A%0AName:%0AEmail:%0AWebsite:%0AWhat%20do%20you%20need%20help%20with?%0A%0AThank%20you!"
                className="p-3 rounded-full border border-gray-100 bg-white hover:bg-violet-50 hover:text-violet-600 hover:border-violet-200 transition-all text-gray-500 shadow-sm"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Side Image Canvas */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
            {/* Background splatter circles */}
            <div className="absolute inset-0 flex items-center justify-center -z-10">
              {/* Splat 1 */}
              <div className="absolute w-[450px] h-[450px] bg-violet-600/10 rounded-full blur-2xl animate-pulse" />
              {/* Paint Blob shape behind portrait */}
              <div 
                className="absolute w-[360px] h-[360px] bg-violet-600/90 clip-paint-splash rotate-12 opacity-80"
                style={{
                  borderRadius: '50% 50% 30% 70% / 50% 60% 40% 50%',
                }}
              />
              {/* Accent light blotch */}
              <div 
                className="absolute w-[400px] h-[320px] bg-indigo-500/30 clip-paint-splash -rotate-12 transform translate-x-4 translate-y-6"
                style={{
                  borderRadius: '40% 60% 50% 50% / 50% 40% 60% 50%',
                }}
              />
              
              {/* Dynamic Dot Grid pattern */}
              <div className="absolute top-10 left-10 w-24 h-24 bg-[radial-gradient(#7c3aed_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-30" />
              <div className="absolute bottom-10 right-10 w-24 h-24 bg-[radial-gradient(#7c3aed_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-30" />
            </div>

            {/* Frame containing the image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
              className="relative w-[310px] h-[400px] sm:w-[330px] sm:h-[430px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-violet-50"
            >
              <img
                src={rooneyImgUrl}
                alt="Rooney Portrait - Web & Funnel Designer"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              
              {/* Bottom tag bubble */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-white/20 flex items-center justify-between">
                <div>
                  <h4 className="font-sans font-bold text-gray-900 text-sm">Rooney Funnel</h4>
                  <p className="font-sans text-xs text-gray-500">Funnel Architect &amp; Designer</p>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
