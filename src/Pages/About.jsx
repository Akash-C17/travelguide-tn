import React from "react";
import { Container, Row, Col } from "reactstrap";
import Subtitle from "../Shared/Subtitle";
import "../styles/About.css";
import worldImg from "../assets/images/world.png";
import logo1 from "../assets/images/logo1.png";
import Newsletter from "../Shared/Newsletter";
import Contact from "./Contact";

const pillars = [
  {
    icon: "ri-ancient-gate-line",
    title: "Sacred Dravidian Temples",
    desc: "Guided walks across Madurai's Meenakshi Amman Temple, Thanjavur's UNESCO Brihadeeswarar Big Temple, Rameswaram, Chidambaram, and Mylapore with darshan timing & etiquette tips.",
  },
  {
    icon: "ri-building-2-line",
    title: "UNESCO & Historic Monuments",
    desc: "Architectural storytelling at Mahabalipuram's Shore Temple and Pancha Rathas, Gingee Fort, Tiruchirappalli Rockfort, and Chettinad heritage mansions.",
  },
  {
    icon: "ri-compass-3-line",
    title: "Coastal & Literary Memorials",
    desc: "Curated visits to Kanyakumari's Vivekananda Rock Memorial, the 133-ft Thiruvalluvar Statue, Gandhi Mandapam, and Chennai's Valluvar Kottam.",
  },
];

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
                <img
                  src={logo1}
                  height={260}
                  width={260}
                  alt="TamilNadu Guide Emblem"
                />
              </div>
            </Col>
          </Row>

          <Row className="mt-5">
            {pillars.map((item, idx) => (
              <Col lg="4" md="6" className="mb-4" key={idx}>
                <div className="about__pillar-card">
                  <span className="about__pillar-icon">
                    <i className={item.icon}></i>
                  </span>
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <Contact />
      <Newsletter />
    </>
  );
};

export default About;
