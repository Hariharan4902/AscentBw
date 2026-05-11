import React, { useState, useRef, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import './ProjectSection.css';

// --- IMPORT ASSETS ---
import p1 from '../../assets/Projects/project (1).webp';
import p2 from '../../assets/Projects/project (2).webp';
import p3 from '../../assets/Projects/project (3).webp';
import p4 from '../../assets/Projects/project (4).webp';
import p5 from '../../assets/Projects/project (5).webp';
import p6 from '../../assets/Projects/project (6).webp';

const projects = [
  { id: 1, img: p1, title: 'Vibrant', desc: 'Unified branding and website for a health and longevity practice' },
  { id: 2, img: p2, title: 'Just Salad', desc: 'Playful web experience bringing BBMG\'s iconic branding to life' },
  { id: 3, img: p3, title: 'Eppright Homes', desc: 'Premium digital showcase for a custom homebuilder' },
  { id: 4, img: p4, title: 'PBS - North Carolina', desc: 'Interactive website for a storied regional broadcaster' },
  { id: 5, img: p5, title: 'Titan', desc: 'Webflow redesign for a modern RIA growth platform' },
  { id: 6, img: p6, title: 'Betterment', desc: 'Foundational design system for Betterment\'s digital product ecosystem' },
];

const ProjectSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Handle Resize for logic switching
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 992);
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="project-section">
      <Container fluid className="px-0 px-md-5">
        
        {/* --- Header Row --- */}
        <Row className="align-items-center mb-5 project-header px-4 px-md-0">
          <Col md={6}>
            <h2 className="section-title">Work That Makes an Impact</h2>
          </Col>
          <Col md={6} className="text-md-end mt-3 mt-md-0">
            <Button variant="outline-light" className="view-all-btn">
              Explore All Projects
            </Button>
          </Col>
        </Row>

        {/* --- Projects Container --- */}
        <div className="fan-container">
          {projects.map((project, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;

            // Desktop Fan Calculation
            // We fix the center at index 2.5 (between 3rd and 4th card)
            const rotateVal = (index - 2.5) * 8; 
            const xVal = (index - 2.5) * -40;
            // The Arch: Calculate Y based on distance from center
            const yVal = Math.abs(index - 2.5) * 20;

            return (
              <motion.div
                key={project.id}
                className="fan-card-wrapper"
                onMouseEnter={() => !isMobile && setHoveredIndex(index)}
                onMouseLeave={() => !isMobile && setHoveredIndex(null)}
                
                // Animation Logic
                animate={{
                  rotate: isMobile ? 0 : (isHovered ? 0 : rotateVal),
                  x: isMobile ? 0 : (isHovered ? 0 : xVal),
                  // Fix: Y position stays the same on hover (using yVal), only Z-index and Scale change
                  y: isMobile ? 0 : yVal,
                  scale: isMobile ? 1 : (isHovered ? 1.1 : (isAnyHovered ? 0.95 : 1)),
                  zIndex: isHovered ? 100 : index,
                }}
                // Ultra Smooth Transition (EaseOut instead of spring)
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1.0] }}
              >
                {/* Image Card */}
                <div className={`project-card ${isHovered ? 'active' : ''} ${isAnyHovered && !isHovered ? 'blur' : ''}`}>
                  <img src={project.img} alt={project.title} className="project-img" />
                  
                  {/* Overlay Gradient for text readability */}
                  <div className="card-gradient-overlay"></div>
                </div>

                {/* Text Description */}
                <AnimatePresence>
                  {(isHovered || isMobile) && (
                    <motion.div 
                      className="project-info"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h4 className="project-title">{project.title}</h4>
                      <p className="project-desc">{project.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </Container>
    </section>
  );
};

export default ProjectSection;