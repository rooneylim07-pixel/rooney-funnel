import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Facebook, MessageCircle, Linkedin, Mail, ArrowRight, X, Send, CheckCircle, Sparkles } from 'lucide-react';

interface FooterProps {
  onScrollTo: (sectionId: string) => void;
  isContactModalOpen: boolean;
  setContactModalOpen: (open: boolean) => void;
}

export default function Footer({ onScrollTo, isContactModalOpen, setContactModalOpen }: FooterProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessType: 'Coach / Consultant',
    goals: '',
  });

  const rooneyImgUrl = "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d40f1257ee1fdf5151746.png";

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate API Submission
    setTimeout(() => {
      setFormSubmitted(true);
    }, 800);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      businessType: 'Coach / Consultant',
      goals: '',
    });
    setFormSubmitted(false);
    setContactModalOpen(false);
  };

  return (
    <footer id="about" className="relative bg-neutral-950 text-white overflow-hidden">
      
      {/* 1. CTA Banner Section (Ready to Grow) */}
      <div id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 border-b border-neutral-900">
        <div className="bg-gradient-to-r from-neutral-900 to-neutral-950 rounded-3xl p-8 sm:p-12 lg:p-16 border border-neutral-800 relative overflow-hidden shadow-2xl">
          
          {/* Neon splash background */}
          <div className="absolute top-1/2 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl -translate-y-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Col Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="font-sans text-xs sm:text-sm font-bold tracking-widest text-violet-400 uppercase block">
                GET IN TOUCH
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Ready to <span className="text-violet-400 italic">Grow</span> <br />
                Your <span className="text-violet-400 italic">Business?</span>
              </h2>
              <p className="font-sans text-neutral-400 text-base sm:text-lg leading-relaxed max-w-xl">
                Let's build a premium website or automated sales funnel that drives continuous leads, escalates revenue, and wins back your freedom.
              </p>
              
              <div className="pt-2">
                <button
                  onClick={() => window.open('https://www.facebook.com/enhui.lim.37', '_blank')}
                  className="bg-violet-600 hover:bg-violet-700 text-white font-sans font-semibold px-8 py-4 rounded-full shadow-lg shadow-violet-900/30 hover:shadow-violet-800/40 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer group"
                >
                  <span>Let's Talk Now</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Col Image Clip */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative">
                {/* Splat frame behind her */}
                <div 
                  className="absolute inset-0 bg-violet-600/70 clip-paint-splash scale-110 -rotate-6"
                  style={{
                    borderRadius: '40% 60% 70% 30% / 50% 50% 50% 50%',
                  }}
                />
                {/* Image */}
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-neutral-900 shadow-2xl">
                  <img
                    src={rooneyImgUrl}
                    alt="Rooney Portrait Circle"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Spark lines vector decoration */}
                <div className="absolute -top-4 -right-4 text-violet-400 animate-pulse">
                  <Sparkles className="w-8 h-8" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. Core Footer Links & Socials bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo */}
          <div
            onClick={() => onScrollTo('home')}
            className="flex items-center cursor-pointer group"
          >
            <img 
              src="https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f1a4ac4f65406b4fe4f.png" 
              alt="Rooney Funnel Logo" 
              className="h-16 w-auto transition-transform duration-300 group-hover:scale-105 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Copyright text */}
          <p className="font-sans text-xs sm:text-sm text-neutral-500 font-medium">
            &copy; {new Date().getFullYear()} Rooney Funnel. All rights reserved.
          </p>

          {/* Social icons row */}
          <div className="flex items-center space-x-4">
            <a
              href="https://www.facebook.com/enhui.lim.37"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-violet-400 hover:border-violet-900/40 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://api.whatsapp.com/send/?phone=60103931613&text=Hi+Rooney%21+I+came+across+your+work+and+I%27d+love+to+learn+more+about+your+landing+page+services.&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-violet-400 hover:border-violet-900/40 transition-colors flex items-center justify-center"
              aria-label="WhatsApp"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.008c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </a>
            <a
              href="mailto:rooneylim07@gmail.com?subject=Landing%20Page%20Project%20Inquiry&body=Hi%20Rooney,%0A%0AI'd%20love%20to%20work%20with%20you.%0A%0AHere%20are%20my%20details:%0A%0AName:%0AEmail:%0AWebsite:%0AWhat%20do%20you%20need%20help%20with?%0A%0AThank%20you!"
              className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-violet-400 hover:border-violet-900/40 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>

      {/* 3. Lead Capture Contact Dialog Modal */}
      <AnimatePresence>
        {isContactModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetForm}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden z-10 border border-gray-100 text-gray-900"
            >
              {/* Decorative side accent */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-violet-600 to-indigo-600" />

              {/* Close Button */}
              <button
                onClick={resetForm}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 sm:p-10">
                {!formSubmitted ? (
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="space-y-2 text-left">
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2">
                        Let's Talk Funnels <Sparkles className="w-5 h-5 text-violet-500" />
                      </h3>
                      <p className="font-sans text-sm text-gray-500">
                        Tell us about your business goals and let's craft a high-converting roadmap.
                      </p>
                    </div>

                    {/* Contact Form */}
                    <form onSubmit={handleSubmit} className="space-y-4 text-left">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700 tracking-wider uppercase font-sans">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Rooney Lim"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-violet-600 focus:bg-white transition-all font-sans text-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700 tracking-wider uppercase font-sans">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="rooneylim07@gmail.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-violet-600 focus:bg-white transition-all font-sans text-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700 tracking-wider uppercase font-sans">Business Focus</label>
                        <select
                          name="businessType"
                          value={formData.businessType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-violet-600 focus:bg-white transition-all font-sans text-sm"
                        >
                          <option>Coach / Consultant</option>
                          <option>Marketing / Design Agency</option>
                          <option>E-Commerce Retailer</option>
                          <option>SaaS / Tech Startup</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700 tracking-wider uppercase font-sans">Main Funnel / Conversion Goals</label>
                        <textarea
                          name="goals"
                          required
                          rows={3}
                          placeholder="I want to double my inbound book rates and update my current landing page layout..."
                          value={formData.goals}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-violet-600 focus:bg-white transition-all font-sans text-sm resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-violet-600 hover:bg-violet-700 text-white font-sans font-bold py-3.5 rounded-xl shadow-lg shadow-violet-100 hover:shadow-violet-200 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer mt-6"
                      >
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </button>

                    </form>
                  </div>
                ) : (
                  /* Success Screen */
                  <div className="py-10 text-center space-y-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 mx-auto flex items-center justify-center">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl font-bold text-gray-900">Message Received!</h3>
                      <p className="font-sans text-sm text-gray-500 px-4">
                        Thank you, <span className="font-bold text-gray-800">{formData.name}</span>. Rooney will review your business focus (<span className="italic">{formData.businessType}</span>) and respond within 12 hours.
                      </p>
                    </div>

                    <button
                      onClick={resetForm}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-sans font-semibold px-6 py-2.5 rounded-xl transition-all cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </footer>
  );
}
