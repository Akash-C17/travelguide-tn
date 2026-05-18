import React, { useContext, useEffect, useRef, useState } from "react";
import { Container, Row, Col, Form, ListGroup, Alert } from "reactstrap";
import avtar from "../assets/images/avatar.jpg";
import "../styles/Blogdetails.css";
import useFetch from "../hooks/useFetch";
import { useParams } from "react-router-dom";
import FeaturedBlogsList from "../Components/FeaturedBlogs.jsx/FeaturedBlogsList";
import Subtitle from "../Shared/Subtitle";
import Newsletter from "../Shared/Newsletter";
import axios from "axios";
import { BASE_URL } from "../utils/config";
import { AuthContext } from "../context/AuthContext";

const BlogDetails = () => {
  const { id } = useParams();
  const commentMsgRef = useRef("");
  const { user } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [commentStatus, setCommentStatus] = useState(null);

  const { data: blog, loading, error } = useFetch(`blogs/${id}`);

  const {
    data: fetchedComments,
    loading: loadingComments,
    error: errorComments,
  } = useFetch(`comment/${id}/`);

  useEffect(() => {
    if (Array.isArray(fetchedComments)) {
      setComments(fetchedComments);
    } else if (blog?.comments) {
      setComments(blog.comments);
    }
  }, [fetchedComments, blog]);

  const options = { day: "numeric", month: "long", year: "numeric" };

  const submitHandler = async (e) => {
    e.preventDefault();

    const commentMsg = commentMsgRef.current.value.trim();
    if (!commentMsg) return;

    const commentData = {
      comment: commentMsg,
      username: user?.username || "Guest Reader",
      createdAt: new Date().toISOString(),
    };

    if (!BASE_URL) {
      setComments((prev) => [commentData, ...prev]);
      commentMsgRef.current.value = "";
      setCommentStatus("success");
      return;
    }

    try {
      const response = await axios.post(
        `${BASE_URL}/comment/${id}`,
        commentData
      );
      setComments([...comments, response.data]);
      commentMsgRef.current.value = "";
      setCommentStatus("success");
    } catch (err) {
      setComments((prev) => [commentData, ...prev]);
      commentMsgRef.current.value = "";
      setCommentStatus("success");
    }
  };

  if (loading || loadingComments) {
    return (
      <div className="loader-container">
        <div className="loader" />
        <div className="loading-text">Loading travel guide...</div>
      </div>
    );
  }

  if (error || !blog || errorComments) {
    return (
      <div className="error__msg">
        Error loading blog details. Please select a valid travel guide.
      </div>
    );
  }

  const { title, author, createdAt, date, photo, content } = blog;

  return (
    <>
      <section>
        <Container>
          <Row>
            <Col lg="8">
              <div className="blog__content">
                <div className="blog__info">
                  <h2>{title}</h2>

                  <div className="d-flex align-items-center gap-5">
                    <span className="blog__rating d-flex align-items-center gap-1">
                      <span>
                        <i className="ri-user-line"></i>
                        {author}
                      </span>
                    </span>
                  </div>
                  <div className="blog__extra-details">
                    <span>
                      <i className="ri-calendar-line"></i>
                      {new Date(createdAt || date).toLocaleDateString(
                        "en-IN",
                        options
                      )}
                    </span>
                    <span>
                      <i className="ri-chat-3-line"></i>
                      {comments?.length || 0}{" "}
                      {comments?.length === 1 ? "Comment" : "Comments"}
                    </span>
                  </div>
                  <h5>Heritage Guide Notes</h5>
                  <p style={{ whiteSpace: "pre-line" }}>{content}</p>
                  <img src={photo} alt={title} />
                </div>

                <div className="blog__reviews mt-4">
                  <h4>Reader Comments</h4>
                  {commentStatus === "success" && (
                    <Alert
                      color="success"
                      toggle={() => setCommentStatus(null)}
                    >
                      Comment added!
                    </Alert>
                  )}
                  <Form onSubmit={submitHandler}>
                    <div className="review__input">
                      <input
                        type="text"
                        placeholder="Share your thoughts or Tamil Nadu travel tips"
                        required
                        ref={commentMsgRef}
                      />
                      <button className="primary__btn text-white" type="submit">
                        Submit
                      </button>
                    </div>
                  </Form>
                  <ListGroup className="user__reviews">
                    {comments?.map((comment, index) => (
                      <div className="review__item" key={index}>
                        <img src={avtar} alt={comment.username || "Reader"} />

                        <div className="w-100">
                          <div className="d-flex align-items-center justify-content-between">
                            <div>
                              <h5>{comment.username || comment.name || "Traveler"}</h5>
                              <p>
                                {new Date(
                                  comment.createdAt || Date.now()
                                ).toLocaleDateString("en-IN", options)}
                              </p>
                            </div>
                          </div>
                          <h6>{comment.comment}</h6>
                        </div>
                      </div>
                    ))}
                  </ListGroup>
                </div>
              </div>
            </Col>
            <Col lg="4">
              <div className="Featured__blogs">
                <div className="title">
                  <Subtitle subtitle={"More Heritage Guides"} />
                </div>
                <div className="mx-auto md:text-center">
                  <FeaturedBlogsList lg={11} md={10} sm={11} />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <Newsletter />
    </>
  );
};

export default BlogDetails;
