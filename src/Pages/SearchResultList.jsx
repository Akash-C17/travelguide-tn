import React from "react";
import CommonSection from "../Shared/CommonSection";
import { Container, Row, Col, Button } from "reactstrap";
import TourCard from "../Shared/TourCard";
import { useLocation, Link } from "react-router-dom";
import "../Shared/searchbar.css";
import Newsletter from "../Shared/Newsletter";

const SearchResultList = () => {
  const location = useLocation();
  const searchResult = location.state?.searchResult || [];
  const query = location.state?.query;

  return (
    <div>
      <CommonSection
        title={
          query
            ? `Search Results for "${query}"`
            : "Tamil Nadu Tour Search Results"
        }
      />
      <section>
        <Container>
          <Row>
            {searchResult.length === 0 ? (
              <Col lg="12">
                <div className="no-results">
                  <p>
                    No matching Tamil Nadu tours found. Try searching Madurai,
                    Thanjavur, Kanyakumari, Temple, Monument, or Memorial.
                  </p>
                  <Button className="btn primary__btn w-25 align-items-center">
                    <Link to="/tours">Explore All Tours</Link>
                  </Button>
                </div>
              </Col>
            ) : (
              searchResult.map((tour) => (
                <Col
                  lg="3"
                  md="6"
                  sm="6"
                  className="mb-4"
                  key={tour._id || tour.id}
                >
                  <TourCard tour={tour} />
                </Col>
              ))
            )}
          </Row>
        </Container>
      </section>
      <Newsletter />
    </div>
  );
};

export default SearchResultList;
