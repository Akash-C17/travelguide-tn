import React from "react";
import { Button, Col } from "reactstrap";
import useFetch from "../../hooks/useFetch";
import BlogCard from "../../Shared/BlogCard";
import "../../Shared/Blogcard.css";
import { NavLink } from "react-router-dom";

const FeaturedBlogsList = ({ lg, sm, md }) => {
  const { data: featuredBlogs, loading } = useFetch("blogs/featured");

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader" />
        <div className="loading-text">Loading travel guides...</div>
      </div>
    );
  }

  return (
    <>
      {Array.isArray(featuredBlogs) &&
        featuredBlogs.map((blog) => (
          <Col
            lg={lg}
            md={md}
            sm={sm}
            className="mb-4"
            key={blog._id || blog.id}
          >
            <BlogCard blog={blog} />
          </Col>
        ))}
      <div className="viall__btn">
        <NavLink to="/blogs">
          <Button className="btn primary__btn">View All Travel Guides</Button>
        </NavLink>
      </div>
    </>
  );
};

export default FeaturedBlogsList;
