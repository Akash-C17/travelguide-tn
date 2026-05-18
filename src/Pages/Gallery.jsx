import React from "react";
import { Container, Row, Col } from "reactstrap";
import Subtitle from "../Shared/Subtitle";
import MasonryImagesGallery from "../Components/Image-gallery/MasonryImagesGallery";

const Gallery = () => {
  return (
    <section>
      <Container>
        <Row>
          <Col lg="12">
            <Subtitle subtitle={"Tamil Nadu Gallery"} />
            <h2 className="gallery__title">
              Temples, Monuments &amp; Memorials Across Tamil Nadu
            </h2>
          </Col>
          <Col lg="12">
            <MasonryImagesGallery />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Gallery;
