import React from "react";
import "../styles/Home.css";
import { Container, Row, Col } from "reactstrap";
import heroImg from "../assets/images/hero-img01.jpg";
import heroImg2 from "../assets/images/hero-img02.jpg";
import heroImg3 from "../assets/images/hero-img03.jpg";
import Subtitle from "../Shared/Subtitle";
import worldImg from "../assets/images/world.png";
import experienceImage from "../assets/images/experience.jpg";
import SearchBar from "../Shared/SearchBar";
import ServiceList from "../Services/ServiceList";
import FeaturedToursList from "../Components/FeaturedTours/FeaturedToursList";
import MasonryImagesGallery from "../Components/Image-gallery/MasonryImagesGallery";
import Testimonials from "../Components/Testimonials/Testimonials";
import Newsletter from "../Shared/Newsletter";
import Contact from "./Contact";
import FeaturedBlogsList from "../Components/FeaturedBlogs.jsx/FeaturedBlogsList";

const Home = () => {
  return (
    <>
      <section>
        <Container>
          <Row>
            <Col lg="6">
              <div className="hero__content">
                <div className="hero__subtitle d-flex align-items-center">
                  <Subtitle subtitle={"Vanakkam • Tamil Nadu"} />
                  <img src={worldImg} alt="Tamil Nadu Heritage" />
                </div>
                <h1>
                  Guided Journeys Through Tamil Nadu&apos;s{" "}
                  <span className="highlight">
                    Temples, Monuments &amp; Memorials
                  </span>
                </h1>
                <p>
                  Discover 2,000 years of living Dravidian heritage—from the
                  towering gopurams of Madurai and Thanjavur&apos;s UNESCO Chola
                  marvels to Mahabalipuram&apos;s coastal stone monuments and
                  Kanyakumari&apos;s ocean memorials—with certified local tour
                  guides.
                </p>
              </div>
            </Col>
            <Col lg="2">
              <div className="hero__img-box">
                <img src={heroImg} alt="Meenakshi Amman Temple, Madurai" />
                <span className="hero__tag">Madurai • Temple</span>
              </div>
            </Col>
            <Col lg="2">
              <div className="hero__img-box video-box mt-4">
                <img
                  src={heroImg3}
                  alt="Vivekananda Rock Memorial, Kanyakumari"
                />
                <span className="hero__tag">Kanyakumari • Memorial</span>
              </div>
            </Col>
            <Col lg="2">
              <div className="hero__img-box mt-5">
                <img src={heroImg2} alt="Shore Temple, Mahabalipuram" />
                <span className="hero__tag">Mamallapuram • Monument</span>
              </div>
            </Col>
            <SearchBar />
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg="12">
              <h5 className="services__subtitle">What We Guide</h5>
              <h2 className="services__title">
                Curated Tamil Nadu Tour Services
              </h2>
            </Col>
          </Row>
          <ServiceList />
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg="12" className="mb-5">
              <Subtitle subtitle={"Explore Tamil Nadu"} />
              <h2 className="featured__tour-title">
                Featured Temples, Monuments &amp; Memorials
              </h2>
            </Col>
            <FeaturedToursList />
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row className="align-items-center">
            <Col lg="6">
              <div className="experience__content">
                <Subtitle subtitle={"Local Expertise"} />
                <h2>
                  With Deep Heritage Knowledge <br /> We Guide Every Step
                </h2>
                <p>
                  From Chola bronze guilds and Pallava rock-cut artistry to
                  traditional Chettinad architecture and coastal memorials, our
                  licensed Tamil Nadu guides turn every landmark into a living
                  story.
                </p>
              </div>

              <div className="counter__wrapper d-flex align-items-center gap-5">
                <div className="counter__box">
                  <span>12k+</span>
                  <h6>Guided Travelers</h6>
                </div>
                <div className="counter__box">
                  <span>50+</span>
                  <h6>Temples &amp; Monuments</h6>
                </div>
                <div className="counter__box">
                  <span>15+</span>
                  <h6>Years Guiding TN</h6>
                </div>
              </div>
            </Col>
            <Col lg="6">
              <div className="experience__img">
                <img
                  src={experienceImage}
                  alt="Arunachaleswarar Temple, Thiruvannamalai"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg="12">
              <Subtitle subtitle={"Gallery"} />
              <h2 className="gallery__title">
                Sacred Temples, Monuments &amp; Memorials Gallery
              </h2>
            </Col>
            <Col lg="12">
              <MasonryImagesGallery />
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <div className="title">
            <Subtitle subtitle={"Travel Guide Blogs"} />
          </div>
          <Row>
            <FeaturedBlogsList lg={4} md={6} sm={6} />
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg="12">
              <Subtitle subtitle={"Testimonials"} />
              <h2 className="testimonials__title">
                What Our Travelers Say About Tamil Nadu
              </h2>
            </Col>
            <Testimonials />
          </Row>
        </Container>
      </section>

      <Contact />
      <Newsletter />
    </>
  );
};

export default Home;
