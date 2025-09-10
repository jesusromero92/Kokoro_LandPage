import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MENUS } from '../data/menu-data'; // Adjust the import according to your structure
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'; // Import icons
import { motion } from 'framer-motion'; // Import motion from framer-motion

const Galeria = () => {
  const [selectedMenu, setSelectedMenu] = useState(MENUS[0]);
  const carouselRef = useRef(null);
  const itemRefs = useRef([]);
  const menuButtonsRef = useRef(null);
  const individualMenuButtonRefs = useRef([]);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMenuArrowLeft, setShowMenuArrowLeft] = useState(false);
  const [showMenuArrowRight, setShowMenuArrowRight] = useState(false);
  const [contentOverflows, setContentOverflows] = useState(false);

  const [isMobileScreen, setIsMobileScreen] = useState(window.innerWidth < 768);

  // --- Callbacks (ensure these are defined before being used in effects) ---
  const updateMenuArrowVisibility = useCallback(() => {
    if (menuButtonsRef.current) {
      const { scrollWidth, clientWidth, scrollLeft } = menuButtonsRef.current;
      const overflows = scrollWidth > clientWidth;
      setShowMenuArrowLeft(overflows && scrollLeft > 0);
      setShowMenuArrowRight(overflows && Math.round(scrollLeft + clientWidth) < scrollWidth - 1);
    }
  }, []);

  const updateContentOverflows = useCallback(() => {
    if (carouselRef.current) {
      setContentOverflows(carouselRef.current.scrollWidth > carouselRef.current.clientWidth);
    }
  }, []);

  const scrollToItem = useCallback((index, inlineAlignment = 'center') => {
    if (itemRefs.current[index]) {
      itemRefs.current[index].scrollIntoView({
        behavior: 'smooth',
        // Removed block: 'nearest' to prevent vertical scrolling
        inline: inlineAlignment
      });
    }
  }, []);

  // --- Effects ---
  useEffect(() => {
    const handleResize = () => {
      const newIsMobile = window.innerWidth < 768;
      setIsMobileScreen(newIsMobile);
      if (carouselRef.current) {
        carouselRef.current.scrollLeft = 0;
        setCurrentIndex(0);
      }
      updateContentOverflows();
      updateMenuArrowVisibility();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateContentOverflows, updateMenuArrowVisibility]);

  const menuItems = selectedMenu.items;

  useEffect(() => {
    updateMenuArrowVisibility();
    const handleMenuScroll = () => {
      updateMenuArrowVisibility();
    };

    if (menuButtonsRef.current) {
      menuButtonsRef.current.addEventListener('scroll', handleMenuScroll);
    }

    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 0;
      setCurrentIndex(0);
      updateContentOverflows();
    }

    return () => {
      if (menuButtonsRef.current) {
        menuButtonsRef.current.removeEventListener('scroll', handleMenuScroll);
      }
    };
  }, [selectedMenu, updateMenuArrowVisibility, updateContentOverflows]);

  useEffect(() => {
    if (!carouselRef.current || menuItems.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            const index = parseInt(entry.target.dataset.index, 10);
            if (index !== -1) {
              setCurrentIndex(index);
            }
          }
        });
      },
      {
        root: carouselRef.current,
        rootMargin: '0px',
        threshold: 0.6,
      }
    );

    const timeoutId = setTimeout(() => {
      itemRefs.current.forEach((item, index) => {
        if (item) {
          item.dataset.index = index; // Ensure data-index is set
          observer.observe(item);
        }
      });
      updateContentOverflows();
    }, 0);


    return () => {
      clearTimeout(timeoutId);
      observer.disconnect(); // Disconnect observer on cleanup
    };
  }, [menuItems, updateContentOverflows]); // Depend on menuItems to re-run for new menu

  // --- Handlers ---
  const handleMenuChange = (menu, index) => {
    setSelectedMenu(menu);
    // Scroll the selected menu button into view using the parent div as the scrollable element
    if (individualMenuButtonRefs.current[index] && menuButtonsRef.current) {
      individualMenuButtonRefs.current[index].scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        // Do NOT specify 'block: "nearest"' or "start" here, as it can cause vertical page scroll
        // if the parent container doesn't control block/vertical scrolling.
        // By default, it's 'start', which for horizontal scrolling isn't usually an issue.
      });
    }
    // Set a timeout to ensure updateContentOverflows runs after state updates and DOM potentially re-renders
    setTimeout(() => {
      updateContentOverflows();
      // After changing the menu, we want to reset the carousel scroll position to the beginning
      if (carouselRef.current) {
        carouselRef.current.scrollLeft = 0;
        setCurrentIndex(0);
      }
    }, 0);
  };

  const handleMouseDown = (e) => {
    // Only allow dragging on mobile screens
    if (!isMobileScreen) return;
    setIsDragging(true);
    setStartX(e.clientX);
    setScrollLeft(carouselRef.current.scrollLeft);
    // Prevent default to avoid image dragging or text selection
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isMobileScreen || !isDragging) return;
    e.preventDefault(); // Prevent default to avoid unintended browser actions
    const distance = e.clientX - startX;
    let newScrollLeft = scrollLeft - distance;
    carouselRef.current.scrollLeft = newScrollLeft;
  };

  const handleMouseUp = () => {
    if (!isMobileScreen) return;
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    if (!isMobileScreen) return;
    setIsDragging(false);
  };

  const scrollMenu = (direction) => {
    if (menuButtonsRef.current) {
      const scrollAmount = 150;
      if (direction === 'left') {
        menuButtonsRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        menuButtonsRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
      setTimeout(updateMenuArrowVisibility, 100);
    }
  };

  const navigateCarousel = (direction) => {
    if (carouselRef.current && itemRefs.current[0]) {
      const carouselElement = carouselRef.current;
      const itemWidth = itemRefs.current[0].offsetWidth;
      const itemMarginRight = 24;
      const scrollAmount = itemWidth + itemMarginRight;

      if (isMobileScreen) {
        let newIndex = currentIndex;
        if (direction === 'left') {
          newIndex = Math.max(0, currentIndex - 1);
        } else {
          newIndex = Math.min(menuItems.length - 1, currentIndex + 1);
        }
        setCurrentIndex(newIndex);
        scrollToItem(newIndex, 'center');
      } else {
        let targetScrollLeft = carouselElement.scrollLeft;
        if (direction === 'left') {
          targetScrollLeft -= scrollAmount;
        } else {
          targetScrollLeft += scrollAmount;
        }

        targetScrollLeft = Math.max(0, Math.min(targetScrollLeft, carouselElement.scrollWidth - carouselElement.clientWidth));

        carouselElement.scrollTo({
          left: targetScrollLeft,
          behavior: 'smooth'
        });
      }
    }
  };

  const isAtStart = carouselRef.current ? carouselRef.current.scrollLeft === 0 : true;
  const isAtEnd = carouselRef.current ?
    Math.round(carouselRef.current.scrollLeft + carouselRef.current.clientWidth) >= carouselRef.current.scrollWidth - 1 :
    false;

  // Define animation variants for the cards
  const cardVariants = {
    hidden: { opacity: 0, y: 50 }, // Initial state: invisible and slightly below
    visible: (i) => ({ // 'i' will be the index passed from custom
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6, // Animation duration
        ease: "easeOut", // Easing function
        delay: i * 0.1, // Stagger effect: delay by 0.1s for each subsequent item
      },
    }),
  };

  return (
    <div id="galeria" className="bg-black flex flex-col items-center py-4 px-4 font-inter pt-12 pb-12" style={{ scrollMarginTop: '50px', overflowY: 'hidden' }}> {/* REMOVED h-[700px] */}

      {/* Galeria Title Section */}
<div className="w-full text-center mb-1">
  {/* New wrapper div to control the h2 and hr width together */}
  <div className="inline-block"> {/* Makes this div only as wide as its content */}
    <h2
      className="font-child-marker text-[clamp(2rem,_4vw,_3rem)] font-bold text-red-800 whitespace-nowrap overflow-hidden text-ellipsis sm:text-2xl sm:text-4xl lg:text-5xl xl:text-6xl"
      // Removed inline-block from h2 itself, as its parent will now handle the width
      style={{ fontFamily: 'Child Marker', fontWeight: 'bold', color: '#9b2226' }}
    >
      Galeria
    </h2>
    {/* Remove specific width from hr, it will now naturally fit its inline-block parent */}
    <hr className="mt-2 mb-6" style={{ border: '1px solid #9b2226', width: '100%' }} />
    {/* Keeping width: '100%' here ensures the hr takes 100% of its new, smaller inline-block parent's width */}
  </div>
</div>

      {/* Menu selection buttons with arrows */}
      <div className="relative w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-4xl flex items-center justify-center mb-6">
        {showMenuArrowLeft && (
          <button
            onClick={() => scrollMenu('left')}
            className="absolute left-0 z-10 p-2 bg-white bg-opacity-0 rounded-full shadow-none hover:bg-gray-100 hover:bg-opacity-75 focus:outline-none transition-colors duration-200"
            aria-label="Scroll left menu"
          >
            <FaChevronLeft className="text-blue-500 text-2xl" />
          </button>
        )}
        <div
          ref={menuButtonsRef}
          className="flex w-full overflow-x-auto scrollbar-hide px-4 py-2 pt-4 justify-around sm:justify-between"
          onScroll={updateMenuArrowVisibility}
        >
          {MENUS.map((menu, index) => (
            <button
              key={index}
              ref={el => individualMenuButtonRefs.current[index] = el}
              className={`flex-shrink-0 px-4 py-2 rounded-lg font-semibold whitespace-nowrap font-child-marker text-xl ${menu.color} ${selectedMenu.titulo === menu.titulo ? 'bg-gray-300' : ''} focus:outline-none`}
              onClick={() => handleMenuChange(menu, index)}
            >
              {menu.titulo}
            </button>
          ))}
        </div>
        {showMenuArrowRight && (
          <button
            onClick={() => scrollMenu('right')}
            className="absolute right-0 z-10 p-2 bg-white bg-opacity-0 rounded-full shadow-none hover:bg-gray-100 hover:bg-opacity-75 focus:outline-none transition-colors duration-200"
            aria-label="Scroll right menu"
          >
            <FaChevronRight className="text-blue-500 text-2xl" />
          </button>
        )}
      </div>

      {/* Container for the image carousel with arrows and indicators */}
      <div className="w-full flex justify-center relative">
        {!isMobileScreen && !isAtStart && contentOverflows && ( // Only show arrows if content overflows and not mobile
          <button
            onClick={() => navigateCarousel('left')}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full focus:outline-none transition-colors duration-200
                          bg-transparent shadow-none hover:bg-gray-100 hover:bg-opacity-25`}
            aria-label="Previous image"
          >
            <FaChevronLeft className="text-blue-500 text-2xl" />
          </button>
        )}
        {!isMobileScreen && !isAtEnd && contentOverflows && ( // Only show arrows if content overflows and not mobile
          <button
            onClick={() => navigateCarousel('right')}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full focus:outline-none transition-colors duration-200
                          bg-transparent shadow-none hover:bg-gray-100 hover:bg-opacity-25`}
            aria-label="Next image"
          >
            <FaChevronRight className="text-blue-500 text-2xl" />
          </button>
        )}

        {/* Image carousel */}
<div
  ref={carouselRef}
  className={`w-full overflow-x-auto overflow-y-hidden scrollbar-hide px-4 flex h-[450px] items-center
            ${isMobileScreen ? 'snap-x snap-mandatory cursor-grab' : 'overflow-x-hidden'}
            ${!contentOverflows ? 'justify-center' : ''}
            ${isDragging ? 'grabbing' : 'grab'}`}  // Add grab/grabbing cursor for visual feedback on mobile
  // Apply mouse handlers ONLY if isMobileScreen is true
  {...(isMobileScreen ? {
    onMouseDown: handleMouseDown,
    onMouseMove: handleMouseMove,
    onMouseUp: handleMouseUp,
    onMouseLeave: handleMouseLeave,
  } : {})}  // If not mobile, pass an empty object for event handlers
  onScroll={() => {  // Keep the onScroll logic for desktop as well for arrow visibility
    if (carouselRef.current) {
      clearTimeout(carouselRef.current.scrollTimeout);
      carouselRef.current.scrollTimeout = setTimeout(() => {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        setShowMenuArrowLeft(scrollLeft > 0);
        setShowMenuArrowRight(Math.round(scrollLeft + clientWidth) < scrollWidth - 1);
      }, 50);
    }
  }}
>
  {menuItems.map((item, index) => (
    <motion.div
      // **Important: Use selectedMenu.titulo as part of the key to reset animation**
      key={`${selectedMenu.titulo}-${item.id || index}`}
      ref={el => itemRefs.current[index] = el}
      className={`flex-shrink-0 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 border border-gray-200 ${isMobileScreen ? 'w-full snap-center' : 'w-80 sm:w-96'}`}
      style={{ height: '380px', marginRight: '24px' }}
      // Framer Motion animation props
      variants={cardVariants}
      initial="hidden"  // Start from the 'hidden' state
      whileInView="visible"  // Animate to 'visible' when in view
      viewport={{ root: carouselRef, once: false, amount: 0.6 }}  // Observe in carousel, re-trigger if goes out and comes back, 60% visibility
      custom={index}  // Pass the index as a custom prop to the variants
    >
      <img
        src={item.foto}
        alt={item.nombre || `Gallery Image ${index + 1}`}
        className="w-full h-[80%] object-contain rounded-lg mb-4 border border-gray-100"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://placehold.co/300x200/CCCCCC/666666?text=Error`;
        }}
      />
      <div className="text-center">
        {/* Apply font-child-marker to the product title */}
        <p className="font-child-marker text-lg font-semibold text-gray-700">
          {item.nombre || `Beautiful Scene ${index + 1}`}
        </p>
      </div>
    </motion.div>
  ))}
</div>

      </div>

      {/* Dot indicators - Visible only on mobile */}
      <div className={`flex justify-center mt-4 space-x-2 ${isMobileScreen ? 'block' : 'hidden'}`}>
        {menuItems.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              scrollToItem(index, 'center');
            }}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              currentIndex === index ? 'bg-blue-500' : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Galeria;