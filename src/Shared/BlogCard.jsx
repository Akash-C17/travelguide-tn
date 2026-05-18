import React from "react";
import { Card, CardBody } from "reactstrap";
import { Link } from "react-router-dom";
import "./Blogcard.css";

const BlogCard = ({ blog }) => {
  const { _id, id, title, author, date, photo, comments, category } = blog;
  const blogId = _id || id;

  return (
    <div className="blog__card">
      <Card>
        <Link to={`/blogs/${blogId}`}>
          <div className="blog__img">
            <img src={photo} alt={title} />
            {category && <span>{category}</span>}
          </div>
        </Link>
        <CardBody>
          <div className="card__top d-flex align-items-center justify-content-between">
            <span className="blog__location d-flex align-items-center gap-1">
              <i className="ri-user-line"></i>
              {author}
            </span>
            <span className="blog__rating d-flex align-items-center gap-1">
              <span>{date}</span>
            </span>
          </div>

          <h5 className="blog__title">
            <Link to={`/blogs/${blogId}`}>
              <div>{title}</div>
            </Link>
          </h5>

          <div className="card__bottom d-flex align-items-center justify-content-between mt-3">
            <h5>
              {comments?.length || 0} <span>Comments</span>
            </h5>
            <button className="btn booking__btn">
              <Link to={`/blogs/${blogId}`}>
                <div>Read Guide</div>
              </Link>
            </button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default BlogCard;
