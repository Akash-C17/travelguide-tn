import React from "react";
import { Container, Row, Col } from "reactstrap";
import Subtitle from "../Shared/Subtitle";
import "../styles/About.css";
import worldImg from "../assets/images/world.png";
import logo1 from "../assets/images/logo1.png";
import Newsletter from "../Shared/Newsletter";
import Contact from "./Contact";

const About = () => {
  return (
    <>
      <section className="about">
        <Container>
          <Row className="align-items-center">
            <Col lg="6">
              <div className="hero__content">
                <div className="hero__subtitle d-flex align-items-center">
                  <Subtitle subtitle={"About TamilNadu Guide"} />
                  <img src={worldImg} alt="Tamil Nadu Guide" />
                </div>
                <h1>
                  Preserving Heritage &amp; Guiding{" "}
                  <span className="highlight">Unforgettable Journeys</span>
                </h1>
                <p>
                  TamilNadu Guide connects curious travelers with certified
                  historians, temple architecture storytellers, and regional
                  route planners across Tamil Nadu. Whether you are exploring
                  UNESCO Chola temples in Thanjavur, Pallava rock-cut monuments
                  in Mamallapuram, or coastal memorials in Kanyakumari and
                  Chennai, our guides deliver authentic cultural context,
                  temple etiquette tips, and seamless local logistics.
                </p>
              </div>
            </Col>
            <Col lg="6">
              <div className="about__image d-flex align-items-center justify-content-center">
                <img src={logo1} height={260} width={260} alt="TamilNadu Guide Emblem" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <Contact />
      <Newsletter />
    </>
  );
};

export default About;
