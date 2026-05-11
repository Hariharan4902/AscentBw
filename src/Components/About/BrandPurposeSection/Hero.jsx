import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import '../../Hero/Hero.css';


const Hero = () => {
  return (
    <section className="hero-section ">
      <Container>
        <Row className="align-items-start mb-5">
          <Col lg={12}>
            
            {/* Row 1: STRATEGY + Subtext */}
            <div className="hero-row top-row">
              <h1 className="hero-text">    SHAPING BRANDS
          </h1>
           
            </div>

            {/* Row 2: Video Pill + MEETS */}
            <div className="hero-row middle-row">
           
              <h1 className="hero-text ms-2 my-4">  WITH PURPOSE</h1>
            </div>

          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;