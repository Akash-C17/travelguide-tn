import React from "react";
import ServiceCard from "./ServiceCard";
import { Col, Row } from "reactstrap";
import weatherImg from "../assets/images/weather.png";
import guideImg from "../assets/images/guide.png";
import customizationImg from "../assets/images/customization.png";
import toursImg from "../assets/images/tours.png";

const serviceData = [
  {
    imgUrl: weatherImg,
    title: "Season & Darshan Timings",
    desc: "Plan visits around temple pooja schedules, festival calendars, and coastal weather.",
  },
  {
    imgUrl: guideImg,
    title: "Certified Heritage Guides",
    desc: "Explore Chola, Pallava, and Pandya architecture with multilingual local experts.",
  },
  {
    imgUrl: customizationImg,
    title: "Custom TN Circuits",
    desc: "Tailor temple trails, UNESCO monuments, and memorial visits to your pace.",
  },
  {
    imgUrl: toursImg,
    title: "Seamless Sightseeing",
    desc: "ASI monument entries, Kanyakumari ferry support, and heritage food stops.",
  },
];

const ServiceList = () => {
  return (
    <div>
      <Row>
        {serviceData.map((item, index) => (
          <Col lg="3" md="6" sm="12" className="mb-4" key={index}>
            <ServiceCard item={item} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ServiceList;
