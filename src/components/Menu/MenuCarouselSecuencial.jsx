import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import MenuCard from "./MenuCard";
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import noScrollbarStyle from "./noScrollbarStyle"; // Assuming this is a CSS module or global style

// Hook para saber dirección de scroll (up/down) - Keep as is, it's not directly related to the carousel issues
function useScrollDirection() {
  const [direction, setDirection] = useState("down");
  const lastScroll = useRef(typeof window !== "undefined" ? window.scrollY : 0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      if (current > lastScroll.current) setDirection("down");
      else if (current < lastScroll.current) setDirection("up");
      lastScroll.current = current;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return direction;
}

export default function MenuCarouselSecuencial({ titulo, color, colorLine, items, visible, alreadyShown }) {
  const scrollRef = useRef(null);
  const titleRef = useRef(null);
  const scrollDirection = useScrollDirection(); // Not used in the current context but kept

  const margin = "-50px";
  const isInView = useInView(titleRef, { margin, once: true });

  const [showCards, setShowCards] = useState(false);
  const [underlineWidth, setUnderlineWidth] = useState(40);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isMobile, setIsMobile] = useState(false); // Initialize to false, will be set on mount
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [isMediumScreen, setIsMediumScreen] = useState(false);

  const [activeDot, setActiveDot] = useState(0);
  const [showArrowsAndDots, setShowArrowsAndDots] = useState(false); // State for arrows and dots visibility

  // Effect to handle window resize and update screen size states
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 750);
      setIsLargeScreen(window.innerWidth >= 1100);
      setIsMediumScreen(window.innerWidth >= 750 && window.innerWidth < 1100);
    };

    // Set initial state based on current window size
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Effect to set underline width based on title width
  useEffect(() => {
    if (titleRef.current) setUnderlineWidth(titleRef.current.offsetWidth);
  }, [titulo]);

  // Show cards animation trigger
  useEffect(() => {
    if (visible) {
      setShowCards(true);
      setTimeout(() => setShowArrowsAndDots(true), 500); // Show arrows and dots after a delay
      return;
    }
    if (isInView && !showCards && !alreadyShown) {
      const timer = setTimeout(() => {
        setShowCards(true);
        setTimeout(() => setShowArrowsAndDots(true), 500); // Show arrows and dots after a delay
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isInView, showCards, visible, alreadyShown]);

  // Function to calculate and update scrollability (left/right)
  const checkScrollability = () => {
    if (scrollRef.current && !isMobile) {
      const { scrollLeft, scrollWidth, offsetWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      // Allow a small tolerance for floating point errors or sub-pixel rendering
      setCanScrollRight(scrollLeft + offsetWidth < scrollWidth - 5);
    } else {
      setCanScrollLeft(false);
      setCanScrollRight(false);
    }
  };

  // Function to calculate the active dot based on scroll position
  const calculateActiveDot = () => {
    if (scrollRef.current && !isMobile) {
      const { scrollLeft, offsetWidth } = scrollRef.current;
      // Calculate how many items are visible at once based on screen size
      let itemsPerView = 1;
      if (isLargeScreen) {
        itemsPerView = 3;
      } else if (isMediumScreen) {
        itemsPerView = 2;
      }
      const pageUnitWidth = offsetWidth;

      if (pageUnitWidth > 0) {
        const newActiveDot = Math.round(scrollLeft / pageUnitWidth); // Use Math.round for better snapping to nearest page
        setActiveDot(newActiveDot);
      }
    } else if (isMobile) {
      setActiveDot(0); // Always show first dot on mobile if no horizontal scroll
    }
  };

  // Combined effect for scrollability, dot calculation, and initial scroll reset
  useEffect(() => {
    const scrollContainer = scrollRef.current;

    const setupCarousel = () => {
      if (scrollContainer) {
        if (!isMobile) {
          scrollContainer.scrollTo({ left: 0, behavior: 'auto' });
        }
        checkScrollability();
        calculateActiveDot();
      }
    };

    setupCarousel();

    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', checkScrollability);
      scrollContainer.addEventListener('scroll', calculateActiveDot);
      const resizeObserver = new ResizeObserver(setupCarousel);
      resizeObserver.observe(scrollContainer);

      return () => {
        scrollContainer.removeEventListener('scroll', checkScrollability);
        scrollContainer.removeEventListener('scroll', calculateActiveDot);
        resizeObserver.disconnect();
      };
    }
  }, [showCards, items, isMobile, isMediumScreen, isLargeScreen]);

  // Scroll functions for non-mobile
  const scrollLeft = () => {
    if (scrollRef.current && !isMobile) {
      const containerWidth = scrollRef.current.offsetWidth;
      scrollRef.current.scrollBy({ left: -containerWidth, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current && !isMobile) {
      const containerWidth = scrollRef.current.offsetWidth;
      scrollRef.current.scrollBy({ left: containerWidth, behavior: 'smooth' });
    }
  };

  // Handle the dot navigation based on scroll position
  const handleDotNavigation = (index) => {
    setActiveDot(index);
    if (scrollRef.current && !isMobile) {
      const containerWidth = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({ left: index * containerWidth, behavior: 'smooth' });
    }
  };

  // Calculate the number of dots to display
  const getNumberOfDots = () => {
    if (isMobile) {
      return 1;
    }
    let itemsPerView = 1;
    if (isLargeScreen) {
      itemsPerView = 3;
    } else if (isMediumScreen) {
      itemsPerView = 2;
    }
    return Math.ceil(items.length / Math.max(1, itemsPerView));
  };

  return (
    <div className="relative mt-12">
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 18 }}
        animate={
          alreadyShown
            ? { opacity: 1, y: 0 }
            : (visible || isInView)
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 18 }
        }
        transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
        className="flex flex-col items-start mb-4 ml-2"
      >
        <span
          className={`
            text-2xl sm:text-3xl font-extrabold uppercase tracking-tight
            ${color}
            transition-colors
          `}
        >
          {titulo}
        </span>
<span
  className={`block h-[3px] mt-2 rounded-full ${colorLine} opacity-70 transition-all`}
  style={{ width: '100%', minWidth: 24 }} // Cambié aquí el ancho a 100%
/>
      </motion.div>

      <div className="relative">
        {/* Scroll Buttons Inside the Carousel - Only show on non-mobile */}
        {showArrowsAndDots && !isMobile && canScrollLeft && (
          <button
            onClick={scrollLeft}
            // Increased z-index to z-50
            className="absolute left-0 top-1/2 -translate-y-1/2 z-50 cursor-pointer"
            aria-label="Scroll left"
          >
            {/* Increased size (h-10 w-10) for thicker arrow */}
            <ChevronLeftIcon className="h-10 w-10 text-green-500 hover:text-green-600 transition-colors" />
          </button>
        )}

        {showArrowsAndDots && !isMobile && canScrollRight && (
          <button
            onClick={scrollRight}
            // Increased z-index to z-50
            className="absolute right-0 top-1/2 -translate-y-1/2 z-50 cursor-pointer"
            aria-label="Scroll right"
          >
            {/* Increased size (h-10 w-10) for thicker arrow */}
            <ChevronRightIcon className="h-10 w-10 text-green-500 hover:text-green-600 transition-colors" />
          </button>
        )}

        {/* Container for Cards */}
        <div
          ref={scrollRef}
          className={`no-scrollbar py-2 ${isMobile
              ? "flex flex-col gap-4 px-4"
              : "flex overflow-x-auto gap-6 snap-x snap-mandatory scroll-smooth"
            }`}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className={`
                ${isMobile ? "w-[90%] mx-auto mb-4" : "flex-none snap-start"}
                ${isMediumScreen ? "sm:w-[calc((100%-1.5rem)/2)]" : ""}
                ${isLargeScreen ? "sm:w-[calc((100%-3rem)/3)]" : ""}
              `}
            >
              <MenuCard {...item} colorLine={colorLine} visible={showCards} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}