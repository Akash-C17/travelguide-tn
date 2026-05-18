import React from "react";
import { Card, CardBody } from "reactstrap";
import { Link } from "react-router-dom";
import "./Tourcard.css";
import calculateAvgRating from "../utils/avgRating";

const TourCard = ({ tour }) => {
  const { _id, id, title, city, photo, price, reviews, category, featured } = tour;
  const tourId = _id || id;

  const { totalRating, avgRating } = calculateAvgRating(reviews || []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="tour__card">
      <Card>
        <div className="tour__img">
          <Link to={`/tours/${tourId}`}>
            <div onClick={handleScrollToTop}>
              <img src={photo} alt={title} />
            </div>
          </Link>
          <span>{category || (featured ? "Featured" : "Tamil Nadu")}</span>
        </div>
        <CardBody>
          <div className="card__top d-flex align-items-center justify-content-between">
            <span className="tour__location d-flex align-items-center gap-1">
              <i className="ri-map-pin-line"></i> {city}
            </span>
            <span className="tour__rating d-flex align-items-center gap-1">
              <i className="ri-star-fill"></i>
              {avgRating === 0 ? null : avgRating}
              {totalRating === 0 ? (
                <span>Not Rated</span>
              ) : (
                <span>({reviews?.length || 0})</span>
              )}
            </span>
          </div>

          <h5 className="tour__title">
            <Link to={`/tours/${tourId}`}>
              <div onClick={handleScrollToTop}>{title}</div>
            </Link>
          </h5>
          <div className="card__bottom d-flex align-items-center justify-content-between mt-3">
            <h5>
              ₹{price}
              <span> / Per Person</span>
            </h5>
            <button className="btn booking__btn">
              <Link to={`/tours/${tourId}`}>
                <div onClick={handleScrollToTop}>Book Guide</div>
              </Link>
            </button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default TourCard;
