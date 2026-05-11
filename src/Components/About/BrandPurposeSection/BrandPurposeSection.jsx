import React, { useEffect, useRef, useState } from 'react';
import './BrandPurposeSection.css';

// --- IMAGE IMPORTS ---
import img1 from '../../../assets/About/Left Image.png'; // Colorful Paint (Tall)
import img2 from '../../../assets/About/About Right Image.png'; // Think Outside Box (Wide)
import img3 from '../../../assets/About/Image.png'; // Yellow Desk (Tall)
import img4 from '../../../assets/About/High Left.png'; // Mockup (Square)
import Hero from './Hero';

const BrandPurposeSection = () => {
  const [visibleItems, setVisibleItems] = useState({});
  const itemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => ({ 
              ...prev, 
              [entry.target.dataset.index]: true 
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    itemsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  };

  return (
    <section className="purpose-section">
      <div className="container-custom">
        
     <Hero />

        {/* --- TWO COLUMN GRID --- */}
        <div className="content-grid mb-5">
          
          {/* === LEFT COLUMN === */}
          <div className="col-left">
            
            {/* 1. Tall Colorful Image */}
            <div 
              className={`grid-item img-tall-1 ${visibleItems['img1'] ? 'reveal' : ''}`} 
              ref={addToRefs} 
              data-index="img1"
            >
              <img src={img1} alt="Creative Abstract" />
            </div>

            {/* 2. Text: Collaborative */}
            <div 
              className={`grid-item text-block ${visibleItems['txt2'] ? 'reveal' : ''}`} 
              ref={addToRefs} 
              data-index="txt2"
            >
              <h3>Collaborative strategy & execution</h3>
              <p>
                At Ascent Brandworks, we begin with clarity and intent. Our approach 
                focuses on understanding business goals, audiences, and challenges to 
                shape brands that are meaningful, consistent, and future-ready. Strategy 
                guides every creative decision we make.
              </p>
            </div>

            {/* 3. Tall Yellow Image */}
            <div 
              className={`grid-item img-tall-2 ${visibleItems['img3'] ? 'reveal' : ''}`} 
              ref={addToRefs} 
              data-index="img3"
            >
              <img src={img3} alt="Creative Workspace" />
            </div>

          </div>

          {/* === RIGHT COLUMN === */}
          <div className="col-right">
            
            {/* 1. Text: Purpose-driven (Aligned with top of Left Image) */}
            <div 
              className={`grid-item text-block ${visibleItems['txt1'] ? 'reveal' : ''}`} 
              ref={addToRefs} 
              data-index="txt1"
            >
              <h3>Purpose-driven brand thinking</h3>
              <p>
                At Ascent Brandworks, we begin with clarity and intent. Our approach 
                focuses on understanding business goals, audiences, and challenges to 
                shape brands that are meaningful, consistent, and future-ready. Strategy 
                guides every creative decision we make.
              </p>
            </div>

            {/* 2. Wide Image (Think Outside Box) */}
            <div 
              className={`grid-item img-wide ${visibleItems['img2'] ? 'reveal' : ''}`} 
              ref={addToRefs} 
              data-index="img2"
            >
              <img src={img2} alt="Think Outside The Box" />
            </div>

            {/* 3. Text: Culture */}
            <div 
              className={`grid-item text-block ${visibleItems['txt3'] ? 'reveal' : ''}`} 
              ref={addToRefs} 
              data-index="txt3"
            >
              <h3>Culture of creativity and collaboration</h3>
              <p>
                Our strength lies in collaboration. We believe the best ideas emerge when 
                diverse perspectives come together. This culture allows us to experiment, 
                refine, and craft solutions that feel authentic, engaging, and relevant 
                to each brand we work with.
              </p>
            </div>

            {/* 4. Square Mockup Image */}
            <div 
              className={`grid-item img-square ${visibleItems['img4'] ? 'reveal' : ''}`} 
              ref={addToRefs} 
              data-index="img4"
            >
              <img src={img4} alt="Brand Identity Mockup" />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default BrandPurposeSection;