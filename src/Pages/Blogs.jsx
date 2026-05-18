import React from "react";
import CommonSection from "../Shared/CommonSection";
import "../styles/Tour.css";
import Newsletter from "../Shared/Newsletter";
import { Container, Row, Col } from "reactstrap";
import BlogCard from "../Shared/BlogCard";
import useFetch from "../hooks/useFetch";

const Blogs = () => {
  const { data: blogs, loading, error } = useFetch("blogs");

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader" />
        <div className="loading-text">Loading travel guides...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error__msg">
        Error loading travel guides. Check your network.
      </div>
    );
  }

  return (
    <div>
      <CommonSection title={"Tamil Nadu Travel Guides & Stories"} />
      <section className="mt-4">
        <Container>
          <Row>
            {Array.isArray(blogs) &&
              blogs.map((blog) => (
                <Col
                  lg="4"
                  md="6"
                  sm="6"
                  className="mb-4"
                  key={blog._id || blog.id}
                >
                  <BlogCard blog={blog} />
                </Col>
              ))}
          </Row>
        </Container>
      </section>
      <Newsletter />
    </div>
  );
};

export default Blogs;
