import React, { useEffect, useRef, useState } from 'react';

// Exact list of 35 Services
const servicesData = [
  "Letter Head", "Business Card", "Office Envelope", "Bill Book / Voucher", "A4 Size Envelope",
  "Id card lanyard", "Bifold / Tri fold Brochure", "Poster / Sunpack board", "Offset Printing", "Digital Printing",
  "Books Magazines", "Rubber Stamp", "Paper / Poly Bags", "Packaging Design", "Award Certificate",
  "Corporate Gifting", "Flex Printing", "Roll Up Standee", "Indoor/ Outdoor Signage", "Vehicle Signs",
  "T-Shirt Printing", "Social Media Post design", "SEO Services", "Social Media Marketing", "Google My Business",
  "G Suite Services", "Digital Business card", "Display ads", "Commercial ads", "Product Photoshoot",
  "Video Editing", "360 Video Shoot", "Reels & shorts Making", "Corporate Profile Video", "Explainer Videos"
];

const ServiceItem = ({ text, direction }) => {
  const domRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 } 
    );

    const currentElement = domRef.current;
    if (currentElement) observer.observe(currentElement);

    return () => {
      if (currentElement) observer.unobserve(currentElement);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`service-item ${direction} ${isVisible ? 'is-visible' : ''}`}
    >
      {text}
    </div>
  );
};

const ServicesList = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Split Data
  const midPoint = Math.ceil(servicesData.length / 2);
  const leftColumn = servicesData.slice(0, midPoint);
  const rightColumn = servicesData.slice(midPoint);

  return (
    <div className="services-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&display=swap');

        html, body {
          margin: 0;
          padding: 0;
          width: 100%;
             scrollbar-width: none;
        }

        .services-wrapper {
          width: 100%;
          overflow-x: hidden; 
          min-height: 255vh; /* Reduced slightly for better fit */
          background-color: #fff;
          font-family: 'Oswald', sans-serif;
          overflow-x: hidden; /* Safety lock */
          padding-bottom: 100px;
        }

         /* --- HEADING --- */

        .services-heading {
          padding-top: 100px;
          position: sticky;
          top: 0;
          width: 100%;
          text-align: center;
          font-size: 5vw;
          line-height: 1;
          font-weight: 700;
          text-transform: uppercase;
          background: rgba(255, 255, 255, 0.98);
          padding-bottom: 20px;
          z-index: 50;
          margin: 0;
          margin-bottom: 80px;
          letter-spacing: -0.02em;
        }

        /* --- SPLIT LAYOUT --- */
        .split-list {
          display: flex;
          justify-content: center;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
        }

        .column {
          width: 45%; /* Safe width */
          display: flex;
          flex-direction: column;
        }

        /* Desktop Alignment */
        .column.left {
          text-align: right;
          padding-right: 40px;
        }

        .column.right {
          text-align: left;
          padding-left: 40px;
          margin-top: -3rem; /* Parallax offset */
        }

        /* --- ANIMATION ITEMS --- */
        .service-item {
          font-size: 1.1rem; 
          text-transform: uppercase;
          font-weight: 500;
          color: #111;
          margin-bottom: 30px; 
          opacity: 0;
          transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.8s ease-out;
          will-change: transform, opacity;
          cursor: pointer;
        }

        .service-item:hover {
          color: #666;
          letter-spacing: 1px;
          transition: letter-spacing 0.3s ease;
        }

        /* Reveal Logic */
        .service-item.left { transform: translateX(-50px); }
        .service-item.right { transform: translateX(50px); }

        .service-item.is-visible {
          opacity: 1;
          transform: translateX(0);
        }

        /* --- MOBILE RESPONSIVENESS --- */
        @media (max-width: 768px) {
          .services-heading {
            font-size: 3rem; /* Fixed readable size */
            margin-bottom: 30px;
            padding-top: 30px;
            background: #fff;
          }

          .services-wrapper {
          width: 100%;
          overflow-x: hidden; 
          min-height: 209vh; /* Reduced slightly for better fit */
         
        }

          .split-list {
            flex-direction: row;
            width: 100%;
            padding: 0 10px;
            box-sizing: border-box;
          }

          .column {
            width: 50%;
            padding: 0;
          }

          .column.left {
            padding-right: 10px;
            text-align: right;
          }

          .column.right {
            padding-left: 10px;
            text-align: left;
            /* Adjust the offset for mobile so it doesn't look broken */
            margin-top: 50px; 
          }

          .service-item {
            font-size: 0.9rem; /* Smaller text for mobile */
            margin-bottom: 20px;
            line-height: 1.3;
          }

          /* Tame the animation distance on mobile to prevent X-scroll */
          .service-item.left { transform: translateX(-20px); }
          .service-item.right { transform: translateX(20px); }
          
          .service-item.is-visible {
            transform: translateX(0);
          }
        }
      `}</style>

      <h1 className="services-heading">SERVICES</h1>

      <div className="split-list">
        {/* LEFT COLUMN */}
        <div 
          className="column left"
          style={{ transform: `translateY(${scrollY * -0.01}px)` }}
        >
          {leftColumn.map((service, i) => (
            <ServiceItem key={i} text={service} direction="left" />
          ))}
        </div>

        {/* RIGHT COLUMN */}
        <div 
          className="column right"
          style={{ transform: `translateY(${scrollY * 0.08}px)` }} // Reduced speed slightly
        >
          {rightColumn.map((service, i) => (
            <ServiceItem key={i} text={service} direction="right" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesList;