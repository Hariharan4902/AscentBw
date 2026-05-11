import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Hero.css';
import pillVideo from '../../assets/showcase_video.mp4'; 

const Hero = () => {
  return (
    <section className="hero-section ">
      <Container>
        <Row className="align-items-start mb-5">
          <Col lg={12}>
            
            {/* Row 1: STRATEGY + Subtext */}
            <div className="hero-row top-row">
              <h1 className="hero-text">STRATEGY</h1>
             {/*  <p className="hero-subtext">
                We help brands grow through strategy,<br />
                design, and digital experiences.
              </p> */}
            </div>

            {/* Row 2: Video Pill + MEETS */}
            <div className="hero-row middle-row">
            {/*   <div className="video-pill-wrapper">
                <video 
                  src={pillVideo} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="pill-video"
                />
              </div> */}
              <h1 className="hero-text ms-2 ">MEETS CREATIVITY</h1>
            </div>

            {/* Row 3: CREATIVITY */}
          {/*   <div className="hero-row bottom-row">
              <h1 className="hero-text">CREATIVITY</h1>
            </div> */}

          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;