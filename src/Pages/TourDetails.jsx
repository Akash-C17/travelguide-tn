import React, { useState, useRef, useEffect, useContext } from "react";
import { Container, Row, Col, Form, ListGroup, Alert } from "reactstrap";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import calculateAvgRating from "../utils/avgRating";
import avtar from "../assets/images/avatar.jpg";
import Booking from "../Components/Booking/Booking";
import "../styles/Tourdetails.css";
import axios from "axios";
import { BASE_URL } from "../utils/config";
import { AuthContext } from "../context/AuthContext";
import FAQ from "../Shared/FAQ";

const TourDetails = () => {
  const { id } = useParams();
  const reviewMsgRef = useRef("");
  const [tourRating, setTourRating] = useState(null);
  const [reviews, setReviews] = useState([]);
  const { user } = useContext(AuthContext);
  const [isReviewSuccess, setIsReviewSuccess] = useState(false);
  const [isReviewError, setIsReviewError] = useState(false);

  const {
    data: tour,
    loading: loadingTour,
    error: errorTour,
  } = useFetch(`tours/${id}`);

  const {
    data: fetchedReviews,
    loading: loadingReviews,
    error: errorReviews,
  } = useFetch(`review/${id}/`);

  useEffect(() => {
    if (Array.isArray(fetchedReviews)) {
      setReviews(fetchedReviews);
    } else if (tour?.reviews) {
      setReviews(tour.reviews);
    }
  }, [fetchedReviews, tour]);

  if (loadingTour || loadingReviews) {
    return (
      <div className="loader-container">
        <div className="loader" />
        <div className="loading-text">Loading tour guide details...</div>
      </div>
    );
  }

  if (errorTour || !tour || errorReviews) {
    return (
      <div className="error__msg">
        Error loading tour details. Please select a valid Tamil Nadu tour.
      </div>
    );
  }

  const {
    photo,
    title,
    desc,
    price,
    city,
    district,
    category,
    duration,
    timings,
    bestSeason,
    highlights,
    distance,
    address,
    maxGroupSize,
  } = tour;
  const { totalRating, avgRating } = calculateAvgRating(reviews);

  const options = { day: "numeric", month: "long", year: "numeric" };

  const submitHandler = async (e) => {
    e.preventDefault();

    const reviewMsg = reviewMsgRef.current.value.trim();
    if (!reviewMsg) return;

    const reviewData = {
      rating: tourRating || 5,
      reviewText: reviewMsg,
      username: user?.username || "Guest Traveler",
      createdAt: new Date().toISOString(),
    };

    if (!BASE_URL) {
      setReviews((prev) => [reviewData, ...prev]);
      setTourRating(null);
      reviewMsgRef.current.value = "";
      setIsReviewSuccess(true);
      return;
    }

    try {
      const response = await axios.post(`${BASE_URL}/review/${id}`, reviewData);
      setReviews([...reviews, response.data]);
      setTourRating(null);
      reviewMsgRef.current.value = "";
      setIsReviewSuccess(true);
    } catch (error) {
      setReviews((prev) => [reviewData, ...prev]);
      setTourRating(null);
      reviewMsgRef.current.value = "";
      setIsReviewSuccess(true);
    }
  };

  const handleRatingClick = (value) => {
    setTourRating((prevRating) => (prevRating === value ? null : value));
  };

  return (
    <>
      <section>
        <Container>
          <Row>
            <Col lg="8">
              <div className="tour__content">
                <img src={photo} alt={title} />

                <div className="tour__info">
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                    <h2>{title}</h2>
                    {category && (
                      <span className="tour__category-pill">{category}</span>
                    )}
                  </div>

                  <div className="d-flex flex-wrap align-items-center gap-4">
                    <span className="tour__rating d-flex align-items-center gap-1">
                      <i className="ri-star-fill"></i>
                      {avgRating === 0 ? null : avgRating}
                      {totalRating === 0 ? (
                        <span>Not Rated</span>
                      ) : (
                        <span>({reviews.length || 0})</span>
                      )}
                    </span>

                    <span>
                      <i className="ri-map-pin-user-fill"></i>
                      {address}
                    </span>
                  </div>

                  <div className="tour__extra-details">
                    <span>
                      <i className="ri-map-pin-2-line"></i>
                      {city}
                      {district ? `, ${district} Dist.` : ""}
                    </span>
                    <span>
                      <i className="ri-money-rupee-circle-line"></i> ₹{price} /
                      Per Person
                    </span>
                    <span>
                      <i className="ri-map-pin-line"></i>
                      {distance} km from Chennai
                    </span>
                    <span>
                      <i className="ri-group-line"></i>
                      {maxGroupSize} People
                    </span>
                  </div>

                  {(duration || timings || bestSeason) && (
                    <div className="tour__guide-meta mb-4">
                      {duration && (
                        <div>
                          <strong>Duration:</strong> {duration}
                        </div>
                      )}
                      {timings && (
                        <div>
                          <strong>Visiting Hours:</strong> {timings}
                        </div>
                      )}
                      {bestSeason && (
                        <div>
                          <strong>Best Season:</strong> {bestSeason}
                        </div>
                      )}
                    </div>
                  )}

                  <h5>Guide Overview</h5>
                  <p>{desc}</p>

                  {Array.isArray(highlights) && highlights.length > 0 && (
                    <div className="mt-4">
                      <h5>Tour Highlights</h5>
                      <ul className="tour__highlights-list">
                        {highlights.map((item, idx) => (
                          <li key={idx}>
                            <i className="ri-checkbox-circle-line"></i> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="tour__reviews mt-4">
                  <h4>Traveler Reviews ({reviews?.length || 0})</h4>
                  {isReviewSuccess && (
                    <Alert
                      color="success"
                      toggle={() => setIsReviewSuccess(false)}
                    >
                      Thank you! Your review has been added.
                    </Alert>
                  )}

                  {isReviewError && (
                    <Alert
                      color="danger"
                      toggle={() => setIsReviewError(false)}
                    >
                      Failed to submit review. Please try again.
                    </Alert>
                  )}

                  <Form onSubmit={submitHandler}>
                    <div className="d-flex align-items-center gap-3 mb-4 rating__group">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <span
                          key={value}
                          onClick={() => handleRatingClick(value)}
                          className={
                            tourRating && value <= tourRating ? "active" : ""
                          }
                        >
                          {value} <i className="ri-star-fill"></i>
                        </span>
                      ))}
                    </div>

                    <div className="review__input">
                      <input
                        type="text"
                        ref={reviewMsgRef}
                        placeholder="Share your experience with this Tamil Nadu tour"
                        required
                      />
                      <button className="primary__btn text-white" type="submit">
                        Submit
                      </button>
                    </div>
                  </Form>
                  <ListGroup className="user__reviews">
                    {reviews?.map((review, index) => (
                      <div className="review__item" key={index}>
                        <img src={avtar} alt={review.username} />

                        <div className="w-100">
                          <div className="d-flex align-items-center justify-content-between">
                            <div>
                              <h5>{review.username}</h5>
                              <p>
                                {new Date(
                                  review.createdAt || Date.now()
                                ).toLocaleDateString("en-IN", options)}
                              </p>
                            </div>
                            <span className="d-flex align-items-center">
                              {review.rating}
                              <i className="ri-star-s-fill"></i>
                            </span>
                          </div>
                          <h6>{review.reviewText}</h6>
                        </div>
                      </div>
                    ))}
                  </ListGroup>
                </div>
              </div>
            </Col>
            <Col lg="4">
              <Booking
                tour={tour}
                avgRating={avgRating}
                totalRating={totalRating}
                reviews={reviews}
              />
            </Col>
          </Row>
        </Container>
      </section>
      <FAQ />
    </>
  );
};

export default TourDetails;
