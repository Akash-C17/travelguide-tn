import React, { useState } from "react";
import "./Newsletter.css";
import { Container, Row, Col, Alert } from "reactstrap";
import MaleTourist from "../assets/images/male-tourist.png";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="newsletter">
      <Container>
        <Row className="align-items-center">
          <Col lg="6">
            <div className="newsletter__content">
              <h2>
                Subscribe for Tamil Nadu Festival Calendars &amp; Heritage Alerts
              </h2>

              <form className="newsletter__input" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button className="btn newsletter__btn" type="submit">
                  Subscribe
                </button>
              </form>

              {subscribed && (
                <Alert
                  color="success"
                  className="mb-3"
                  toggle={() => setSubscribed(false)}
                >
                  Subscribed! You&apos;ll receive seasonal temple darshan timings
                  and Tamil Nadu heritage route updates.
                </Alert>
              )}

              <p>
                Get curated updates on Chithirai Thiruvizha in Madurai,
                Mamallapuram Dance Festival, temple darshan hours, and coastal
                memorial advisories.
              </p>
            </div>
          </Col>
          <Col lg="6">
            <div className="newsletter__img">
              <img src={MaleTourist} alt="Tamil Nadu Traveler Guide" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Newsletter;
