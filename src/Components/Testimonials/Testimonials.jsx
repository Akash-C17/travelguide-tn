import React from "react";
import Slider from "react-slick";
import ava01 from "../../assets/images/ava-1.jpg";
import ava02 from "../../assets/images/ava-2.jpg";
import ava03 from "../../assets/images/ava-3.jpg";

const testimonialsData = [
  {
    quote:
      "Walking through Thanjavur's Brihadeeswarar Temple and Madurai's Meenakshi Gopurams with a certified guide transformed our trip. Every stone inscription came alive.",
    name: "Arvind Ramanathan",
    role: "Heritage Traveler • Bengaluru",
    avatar: ava01,
  },
  {
    quote:
      "Sunrise at Mahabalipuram's Shore Temple and exploring Pancha Rathas before the crowds was magical. Our guide knew every Pallava relief story.",
    name: "Lakshmi Narayanan",
    role: "Architecture Enthusiast • Mumbai",
    avatar: ava02,
  },
  {
    quote:
      "From the Rameswaram 1,212-pillar corridor to the Vivekananda Rock Memorial ferry in Kanyakumari, everything was thoughtfully paced and effortless.",
    name: "Daniel Verghese",
    role: "Solo Explorer • Kochi",
    avatar: ava03,
  },
  {
    quote:
      "Our family loved the Chennai Valluvar Kottam and Mylapore Kapaleeshwarar cultural walk—complete with Thirukkural stories and traditional filter coffee.",
    name: "Priya Venkataraman",
    role: "Family Tour • Hyderabad",
    avatar: ava02,
  },
];

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 1000,
    swipeToSlide: true,
    autoplaySpeed: 2800,
    slidesToShow: 3,

    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slideToScroll: 1,
          dots: true,
          infinite: true,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slideToScroll: 1,
        },
      },
    ],
  };

  return (
    <Slider {...settings}>
      {testimonialsData.map((item, idx) => (
        <div className="testimonials py-4 px-3" key={idx}>
          <p>{item.quote}</p>

          <div className="d-flex align-items-center gap-4 mt-3">
            <img
              src={item.avatar}
              className="w-25 h-25 rounded-2"
              alt={item.name}
            />
            <div>
              <h6 className="mb-0 mt-3">{item.name}</h6>
              <p>{item.role}</p>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  );
};

export default Testimonials;
