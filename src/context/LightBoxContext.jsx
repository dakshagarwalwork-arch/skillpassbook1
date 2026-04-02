import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useCallback,
} from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const LightboxContext = createContext();

export const useLightbox = () => useContext(LightboxContext);

export const LightboxProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);

  // Accepts either a single string (for backwards compatibility) or an array + index
  const openLightbox = (imgData, index = 0) => {
    if (typeof imgData === "string") {
      setImages([imgData]);
      setCurrentIndex(0);
    } else {
      setImages(imgData);
      setCurrentIndex(index);
    }
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
    setTimeout(() => setImages([]), 300); // Clear after fade out
  };

  const nextImg = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setCurrentIndex((prev) => (prev + 1) % images.length);
    },
    [images.length]
  );

  const prevImg = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    },
    [images.length]
  );

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight" && images.length > 1) nextImg();
      if (e.key === "ArrowLeft" && images.length > 1) prevImg();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, nextImg, prevImg, images.length]);

  // Mobile Swipe Handlers
  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchEnd = (e) => {
    if (!touchStart || images.length <= 1) return;
    const touchEnd = e.changedTouches[0].clientX;
    const swipeDistance = touchStart - touchEnd;

    if (swipeDistance > 50) nextImg(); // Swiped left -> Next
    if (swipeDistance < -50) prevImg(); // Swiped right -> Prev
    setTouchStart(null);
  };

  return (
    <LightboxContext.Provider value={{ openLightbox }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/95 backdrop-blur-md animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Top Bar / Close Button */}
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50">
            <span className="text-white/50 font-bold text-sm tracking-widest uppercase">
              {images.length > 1
                ? `${currentIndex + 1} / ${images.length}`
                : "Preview"}
            </span>
            <button
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all hover:scale-110"
              onClick={closeLightbox}
            >
              <X size={24} strokeWidth={2.5} />
            </button>
          </div>

          {/* Left Arrow */}
          {images.length > 1 && (
            <button
              className="absolute left-4 md:left-8 p-3 md:p-4 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all hover:scale-110 z-50 hidden sm:block"
              onClick={prevImg}
            >
              <ChevronLeft size={32} strokeWidth={2.5} />
            </button>
          )}

          {/* Main Image Container */}
          <div
            className="w-full max-w-6xl max-h-[85vh] px-4 md:px-20 flex justify-center items-center"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={images[currentIndex]}
              alt="Enlarged view"
              className="max-w-full max-h-[85vh] rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.5)] object-contain select-none"
              onClick={(e) => e.stopPropagation()}
              draggable="false"
            />
          </div>

          {/* Right Arrow */}
          {images.length > 1 && (
            <button
              className="absolute right-4 md:right-8 p-3 md:p-4 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all hover:scale-110 z-50 hidden sm:block"
              onClick={nextImg}
            >
              <ChevronRight size={32} strokeWidth={2.5} />
            </button>
          )}
        </div>
      )}
    </LightboxContext.Provider>
  );
};
