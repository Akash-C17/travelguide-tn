import React from "react";
import "./Footer.css";
import { Container, Row, Col, ListGroupItem, ListGroup } from "reactstrap";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";

const quick__links = [
  {
    path: "/",
    display: "Home",
  },
  {
    path: "/about",
    display: "About",
  },
  {
    path: "/tours",
    display: "Tours",
  },
  {
    path: "/blogs",
    display: "Travel Guides",
  },
];

const quick__links2 = [
  {
    path: "/gallery",
    display: "Gallery",
  },
  {
    path: "/faq",
    display: "TN Travel FAQ",
  },
  {
    path: "/contact",
    display: "Contact",
  },
  {
    path: "/login",
    display: "Login",
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col lg="3">
            <div className="logo">
              <img src={logo} alt="TamilNadu Guide" />
              <p>
                Your trusted Tamil Nadu heritage companion for sacred temples,
                UNESCO Chola &amp; Pallava monuments, and coastal memorials.
              </p>

              <div className="social__links d-flex align-items-center gap-4">
                <span>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer">
                    <i className="ri-youtube-fill"></i>
                  </a>
                </span>
                <span>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer">
                    <i className="ri-facebook-circle-line"></i>
                  </a>
                </span>
                <span>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer">
                    <i className="ri-instagram-line"></i>
                  </a>
                </span>
                <span>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer">
                    <i className="ri-twitter-line"></i>
                  </a>
                </span>
              </div>
            </div>
          </Col>

          <Col lg="3">
            <h5 className="footer__link-title">Explore</h5>

            <ListGroup className="footer__quick-links">
              {quick__links.map((items, index) => (
                <ListGroupItem key={index} className="ps-0 border-0">
                  <Link to={items.path}>{items.display}</Link>
                </ListGroupItem>
              ))}
            </ListGroup>
          </Col>
          <Col lg="3">
            <h5 className="footer__link-title">Quick Links</h5>

            <ListGroup className="footer__quick-links">
              {quick__links2.map((items, index) => (
                <ListGroupItem key={index} className="ps-0 border-0">
                  <Link to={items.path}>{items.display}</Link>
                </ListGroupItem>
              ))}
            </ListGroup>
          </Col>
          <Col lg="3">
            <h5 className="footer__link-title">Contact</h5>

            <ListGroup className="footer__quick-links">
              <ListGroupItem className="ps-0 border-0 d-flex flex-column flex-md-row align-items-md-center gap-3">
                <div className="d-flex align-items-center gap-2">
                  <span className="text-warning">
                    <i className="ri-mail-line"></i>
                  </span>
                  <h6 className="mb-0">Email:</h6>
                </div>
                <p className="mb-0">
                  <a href="mailto:hello@tamilnaduguide.in" className="color-text">
                    hello@tamilnaduguide.in
                  </a>
                </p>
              </ListGroupItem>

              <ListGroupItem className="ps-0 border-0 d-flex flex-column flex-md-row align-items-md-center gap-3">
                <div className="d-flex align-items-center gap-2">
                  <span className="text-warning">
                    <i className="ri-phone-fill"></i>
                  </span>
                  <h6 className="mb-0">Phone:</h6>
                </div>
                <p className="mb-0">
                  <a href="tel:+919840012345">+91 98400 12345</a>
                </p>
              </ListGroupItem>

              <ListGroupItem className="ps-0 border-0 d-flex flex-column flex-md-row align-items-md-center gap-3">
                <div className="d-flex align-items-center gap-2">
                  <span className="text-warning">
                    <i className="ri-map-pin-line"></i>
                  </span>
                  <h6 className="mb-0">Address:</h6>
                </div>
                <p className="mb-0">Mylapore, Chennai, Tamil Nadu, India</p>
              </ListGroupItem>
            </ListGroup>
          </Col>

          <Col lg="12" className="text-center pt-5">
            <p className="copyright">
              &copy; {year} TamilNadu Guide. All Rights Reserved. Crafted for
              Tamil Nadu Heritage Exploration.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
