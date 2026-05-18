import React, { useRef } from "react";
import "./searchbar.css";
import { Col, Form, FormGroup } from "reactstrap";
import axios from "axios";
import { BASE_URL } from "../utils/config";
import { useNavigate } from "react-router-dom";
import localTours from "../assets/data/tours";

const SearchBar = () => {
  const locationRef = useRef("");
  const distanceRef = useRef(0);
  const maxGroupSizeRef = useRef(0);
  const navigate = useNavigate();

  const filterLocalTours = (location, distance, maxGroupSize) => {
    const query = location.trim().toLowerCase();
    const maxDist = Number(distance) || 0;
    const group = Number(maxGroupSize) || 0;

    return localTours.filter((tour) => {
      const matchesQuery =
        !query ||
        tour.city.toLowerCase().includes(query) ||
        tour.district.toLowerCase().includes(query) ||
        tour.title.toLowerCase().includes(query) ||
        tour.category.toLowerCase().includes(query);
      const matchesDist = !maxDist || tour.distance <= maxDist;
      const matchesGroup = !group || tour.maxGroupSize >= group;
      return matchesQuery && matchesDist && matchesGroup;
    });
  };

  const searchHandler = async (e) => {
    if (e) e.preventDefault();
    const location = locationRef.current.value;
    const distance = distanceRef.current.value;
    const maxGroupSize = maxGroupSizeRef.current.value;

    const searchParams = new URLSearchParams();
    if (location) searchParams.append("city", location);
    if (distance) searchParams.append("distance", distance);
    if (maxGroupSize) searchParams.append("maxGroupSize", maxGroupSize);

    if (!BASE_URL) {
      const results = filterLocalTours(location, distance, maxGroupSize);
      navigate(`/search?${searchParams}`, {
        state: { searchResult: results, query: location },
      });
      return;
    }

    try {
      const response = await axios.get(`${BASE_URL}/search?${searchParams}`);
      navigate(`/search?${searchParams}`, {
        state: { searchResult: response.data.data, query: location },
      });
    } catch (error) {
      const results = filterLocalTours(location, distance, maxGroupSize);
      navigate(`/search?${searchParams}`, {
        state: { searchResult: results, query: location },
      });
    }
  };

  return (
    <Col lg="12">
      <div className="search__bar">
        <Form className="d-flex align-items-center gap-4" onSubmit={searchHandler}>
          <FormGroup className="d-flex gap-3 form__group form__group-fast">
            <span>
              <i className="ri-map-pin-line" />
            </span>
            <div>
              <h6>Destination / Category</h6>
              <input
                type="text"
                placeholder="Madurai, Temple, Memorial..."
                ref={locationRef}
              />
            </div>
          </FormGroup>
          <FormGroup className="d-flex gap-3 form__group form__group-fast">
            <span>
              <i className="ri-map-pin-time-line" />
            </span>
            <div>
              <h6>Max Distance (km)</h6>
              <input
                type="number"
                placeholder="Distance from Chennai"
                ref={distanceRef}
              />
            </div>
          </FormGroup>
          <FormGroup className="d-flex gap-3 form__group form__group-fast">
            <span>
              <i className="ri-group-line" />
            </span>
            <div>
              <h6>Group Size</h6>
              <input type="number" placeholder="0" ref={maxGroupSizeRef} />
            </div>
          </FormGroup>

          <span className="search__icon" type="submit" onClick={searchHandler}>
            <i className="ri-search-line" />
          </span>
        </Form>
      </div>
    </Col>
  );
};

export default SearchBar;
