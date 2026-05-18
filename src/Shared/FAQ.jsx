import React, { useState } from "react";
import "./FAQ.css";
import { Container, Row, Col } from "reactstrap";
import Newsletter from "./Newsletter";

const FAQ = () => {
  const faqData = [
    {
      question: "What is the best season to visit Tamil Nadu temples and monuments?",
      answer:
        "October to March is ideal across Tamil Nadu, offering pleasant coastal breezes in Mahabalipuram and Kanyakumari and comfortable mornings for Madurai, Thanjavur, and Rameswaram temple walks.",
    },
    {
      question: "Is there a dress code for major Tamil Nadu temples?",
      answer:
        "Yes. Traditional or modest attire covering shoulders and knees is recommended at Meenakshi Amman Temple, Ramanathaswamy Temple, and Kapaleeshwarar Temple. Footwear must be left at designated temple stands.",
    },
    {
      question: "How do Vivekananda Rock Memorial and Thiruvalluvar Statue ferries work?",
      answer:
        "Poompuhar Shipping Corporation ferries operate from Kanyakumari pier between 8:00 AM and 4:00 PM (weather permitting). Our local guides coordinate queue timing and memorial entry passes.",
    },
    {
      question: "Can we combine temples, monuments, and memorials in one custom circuit?",
      answer:
        "Yes! Popular circuits include Chennai – Mahabalipuram – Chidambaram – Thanjavur – Madurai – Rameswaram – Kanyakumari, tailored for 3-day, 5-day, or 8-day heritage itineraries.",
    },
    {
      question: "Are ASI monument tickets included or guided at Mahabalipuram and Gingee Fort?",
      answer:
        "Our certified heritage guides help you book ASI composite passes online at Shore Temple, Pancha Rathas, and Gingee Fort to skip ticket counter delays.",
    },
  ];

  const [activeQuestion, setActiveQuestion] = useState(0);

  const toggleQuestion = (index) => {
    setActiveQuestion((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <section>
        <Container>
          <Row>
            <Col>
              <h2 className="text-center">
                Tamil Nadu Travel Guide — Frequently Asked Questions
              </h2>
              <div className="faq__wrapper">
                {faqData.map((item, index) => (
                  <div
                    className={`faq__item ${
                      activeQuestion === index ? "active" : ""
                    }`}
                    key={index}
                    onClick={() => toggleQuestion(index)}
                  >
                    <div className="faq__question">
                      <h4>
                        {item.question}{" "}
                        <span>
                          {activeQuestion === index ? (
                            <i className="ri-arrow-drop-up-line"></i>
                          ) : (
                            <i className="ri-arrow-drop-down-line"></i>
                          )}
                        </span>
                      </h4>
                    </div>
                    {activeQuestion === index && <p>{item.answer}</p>}
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <Newsletter />
    </>
  );
};

export default FAQ;
