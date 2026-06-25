import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const portfolioImages = [
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f24f160064357117b12.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f24257ee1fdf514ebd6.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f24e4daecfbb47d9abe.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f1f6507a7960170df8f.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f1fe4daecfbb47d9a30.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f1ef8473fa2aefaae47.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f1e4ac4f65406b4fec5.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f1e257ee1fdf514eb66.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f1af1600643571179cc.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f1a4ac4f65406b4fe4a.png",
  "https://assets.cdn.filesafe.space/hwF6l54yt2e4D3bksPkC/media/6a3d3f1a71d4b2cdff619bd8.jpg",
];

export default function MyWork() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % portfolioImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + portfolioImages.length) % portfolioImages.length);
  };

  return (
    <section id="portfolio" className="py-16 bg-gray-50/30 overflow-hidden border-b border-gray-100">
      <div className="max-w-[100vw] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-3">
          <span className="font-sans text-xs sm:text-sm font-bold tracking-widest text-violet-600 uppercase block">
            SELECTED PROJECTS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            My Work
          </h2>
          <p className="font-sans text-gray-600 text-base sm:text-lg leading-relaxed font-normal">
            Some of the high-converting landing pages and funnels I've designed.
          </p>
        </div>

        {/* Horizontal Coverflow Carousel */}
        <div className="relative w-full h-[55vh] min-h-[350px] max-h-[600px] flex items-center justify-center mt-2">
          <div className="absolute inset-0 flex items-center justify-center">
            {portfolioImages.map((src, index) => {
              const len = portfolioImages.length;
              let diff = index - currentIndex;
              
              if (diff > len / 2) diff -= len;
              else if (diff < -len / 2) diff += len;

              const isVisible = Math.abs(diff) <= 3; // Show up to 3 on each side
              
              const scale = 1 - Math.abs(diff) * 0.15;
              const zIndex = 30 - Math.abs(diff);
              const opacity = isVisible ? (1 - Math.abs(diff) * 0.25) : 0;

              // Adjust the offset since the full page images are tall and thin
              const translateX = `calc(${diff} * clamp(50px, 10vw, 160px))`;

              return (
                <motion.div
                  key={index}
                  className="absolute top-0 bottom-0 flex items-center justify-center cursor-pointer will-change-transform"
                  onClick={() => setCurrentIndex(index)}
                  animate={{
                    x: translateX,
                    scale,
                    opacity,
                    zIndex,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{ 
                    height: '100%',
                    pointerEvents: isVisible ? 'auto' : 'none'
                  }}
                >
                  <img 
                    src={src}
                    alt={`Portfolio Project ${index + 1}`}
                    className="h-full w-auto max-w-[85vw] object-contain rounded-xl shadow-2xl border border-gray-200 bg-white"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
        
        {/* Floating Navigation Controls */}
        <div className="flex justify-center mt-8 relative z-50">
          <div className="flex items-center space-x-6 bg-white/95 backdrop-blur-md px-6 py-3 rounded-full shadow-xl border border-gray-200">
            <button 
              onClick={prevSlide}
              className="w-10 h-10 flex items-center justify-center rounded-full text-gray-700 hover:bg-violet-100 hover:text-violet-700 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <div className="flex flex-col items-center min-w-[80px]">
              <span className="text-sm font-semibold text-gray-900">Project {currentIndex + 1}</span>
              <span className="text-xs text-gray-500">of {portfolioImages.length}</span>
            </div>

            <button 
              onClick={nextSlide}
              className="w-10 h-10 flex items-center justify-center rounded-full text-gray-700 hover:bg-violet-100 hover:text-violet-700 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
