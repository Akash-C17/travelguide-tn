import React, { useState } from "react";
import CommonSection from "../Shared/CommonSection";
import "../styles/Tour.css";
import useFetch from "../hooks/useFetch";
import TourCard from "./../Shared/TourCard";
import SearchBar from "../Shared/SearchBar";
import Newsletter from "../Shared/Newsletter";
import { Container, Row, Col } from "reactstrap";

const CATEGORIES = ["All", "Temple", "Monument", "Memorial"];

const Tours = () => {
  const { data: tours, loading, error } = useFetch("tours");
  const [selectedCategory, setSelectedCategory] = useState("All");

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader" />
        <div className="loading-text">Loading Tamil Nadu tours...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error__msg">
        Error loading tours. Check your network connection.
      </div>
    );
  }

  const filteredTours = Array.isArray(tours)
    ? tours.filter((tour) =>
        selectedCategory === "All"
          ? true
          : (tour.category || "").toLowerCase() ===
            selectedCategory.toLowerCase()
      )
    : [];

  return (
    <div>
      <CommonSection title={"Tamil Nadu Heritage Tours"} />
      <section>
        <Container>
          <Row>
            <SearchBar />
          </Row>
        </Container>
      </section>
      <section className="pt-0">
        <Container>
          <Row className="mb-4">
            <Col lg="12">
              <div className="tour__filter-tabs d-flex flex-wrap align-items-center justify-content-center gap-3">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`filter__tab-btn ${
                      selectedCategory === category ? "active__filter" : ""
                    }`}
                  >
                    {category === "All" ? "All Sites" : `${category}s`}
                  </button>
                ))}
              </div>
            </Col>
          </Row>
          <Row>
            {filteredTours.map((tour) => (
              <Col
                lg="3"
                md="6"
                sm="6"
                className="mb-4"
                key={tour._id || tour.id}
              >
                <TourCard tour={tour} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <Newsletter />
    </div>
  );
};

export default Tours;
