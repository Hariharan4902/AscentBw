import React, { useRef, useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaPause, FaPlay, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';

// --- VIDEO IMPORTS ---
import showcaseVideoDesktop from '../../assets/showcase_video.mp4';
import showcaseVideoMobile from '../../assets/showcase_video_mobile.mp4'; 

import './ShowcaseVideo.css';

const ShowcaseVideo = () => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  /**
   * ANIMATION LOGIC:
   * 0.0 -> 0.3: Initial state (padding visible, scale 0.85)
   * 0.3 -> 0.5: Expands to fit screen (scale 1, padding 0)
   * 0.5 -> 0.7: Holds at full screen
   * 0.7 -> 1.0: Shrinks back (padding returns, scale 0.85)
   */
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.85, 1, 1, 1, 0.85]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], ["40px", "0px", "0px", "40px"]);
  // This helps ensure the video doesn't bleed out of view on mobile
  const width = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], ["90%", "100%", "100%", "90%"]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="showcase-section" ref={containerRef}>
      <div className="sticky-wrapper">
        <Container fluid className="p-0 d-flex justify-content-center h-100 align-items-center">
          <motion.div 
            className="video-wrapper"
            style={{ 
              scale, 
              borderRadius,
              width
            }}
          >
            <video 
              ref={videoRef}
              key={isMobile ? "mobile" : "desktop"} 
              src={isMobile ? showcaseVideoMobile : showcaseVideoDesktop}
              className="main-video"
              autoPlay 
              loop 
              muted={isMuted}
              playsInline
            />

            <div className="video-controls">
              <button onClick={toggleMute} className="control-btn">
                {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
              </button>
              <button onClick={togglePlay} className="control-btn ms-2">
                {isPlaying ? <FaPause /> : <FaPlay />}
              </button>
            </div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
};

export default ShowcaseVideo;