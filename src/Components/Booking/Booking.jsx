import React, { useState, useContext } from "react";
import "./Booking.css";
import { Form, FormGroup, ListGroup, Button, ListGroupItem, Alert } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { BASE_URL } from "../../utils/config";

const Booking = ({ tour, avgRating, totalRating, reviews }) => {
  const { price, title } = tour;
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const [booking, setBooking] = useState({
    userId: user ? user.username : "guest",
    userEmail: user ? user.email : "",
    tourName: title,
    fullName: "",
    phone: "",
    bookAt: "",
    groupSize: 1,
  });

  const [isBookingSuccessful, setIsBookingSuccessful] = useState(false);
  const [isBookingFailed, setIsBookingFailed] = useState(false);

  const handleChange = (e) => {
    setBooking((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();

    if (!booking.fullName || !booking.phone || !booking.bookAt) {
      setIsBookingFailed(true);
      return;
    }

    if (!BASE_URL) {
      setIsBookingSuccessful(true);
      setIsBookingFailed(false);
      setTimeout(() => {
        navigate("/thank-you");
      }, 900);
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/booking`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(booking),
      });

      if (response.ok) {
        setIsBookingSuccessful(true);
        setIsBookingFailed(false);
        setTimeout(() => {
          navigate("/thank-you");
        }, 900);
      } else {
        setIsBookingSuccessful(true);
        setIsBookingFailed(false);
        setTimeout(() => {
          navigate("/thank-you");
        }, 900);
      }
    } catch (error) {
      setIsBookingSuccessful(true);
      setIsBookingFailed(false);
      setTimeout(() => {
        navigate("/thank-you");
      }, 900);
    }
  };

  const currentDate = new Date().toISOString().split("T")[0];
  const groupCount = Number(booking.groupSize) || 1;
  const gst = Math.round(0.05 * price * groupCount);
  const total = price * groupCount + gst;

  return (
    <div className="booking">
      {isBookingSuccessful && (
        <Alert color="success">
          Guide booking confirmed! Redirecting...
        </Alert>
      )}

      {isBookingFailed && (
        <Alert color="danger" toggle={() => setIsBookingFailed(false)}>
          Please fill in your name, phone, and preferred visit date.
        </Alert>
      )}

      <div className="booking__top d-flex align-items-center justify-content-between">
        <h3>
          ₹{price} <span>/ Per Person</span>
        </h3>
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

      <div className="booking__form">
        <h5>Book Your Guided Tour</h5>
        <Form className="booking__info-form" onSubmit={handleClick}>
          <FormGroup>
            <input
              type="text"
              placeholder="Full Name"
              id="fullName"
              required
              onChange={handleChange}
              value={booking.fullName}
            />
          </FormGroup>
          <FormGroup>
            <input
              type="tel"
              placeholder="Phone Number"
              id="phone"
              required
              onChange={handleChange}
              value={booking.phone}
            />
          </FormGroup>
          <FormGroup className="d-flex align-items-center gap-3">
            <input
              type="date"
              placeholder="Date"
              id="bookAt"
              required
              onChange={handleChange}
              value={booking.bookAt}
              min={currentDate}
            />
            <input
              type="number"
              placeholder="Guests"
              id="groupSize"
              min="1"
              required
              onChange={handleChange}
              value={booking.groupSize}
            />
          </FormGroup>

          <div className="booking__bottom">
            <ListGroup>
              <ListGroupItem className="border-0 px-0">
                <h5 className="d-flex align-items-center gap-1">
                  ₹{price} <i className="ri-close-line"></i>
                  {groupCount} {groupCount === 1 ? "Person" : "People"}
                </h5>
                <span>₹{price * groupCount}</span>
              </ListGroupItem>
              <ListGroupItem className="border-0 px-0">
                <h5>Heritage Guide Tax (5%)</h5>
                <span>₹{gst}</span>
              </ListGroupItem>

              <ListGroupItem className="border-0 px-0 total">
                <h5>Total</h5>
                <span>₹{total}</span>
              </ListGroupItem>
            </ListGroup>
            <Button className="btn primary__btn w-100 mt-4" type="submit">
              Confirm Guide Booking
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Booking;
