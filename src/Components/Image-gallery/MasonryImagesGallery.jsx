import React from "react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import galleryImages from "./galleryImage";

const MasonryImagesGallery = () => {
  return (
    <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 768: 3, 992: 4 }}>
      <Masonry gutter="1rem">
        {galleryImages.map((item, index) => (
          <div className="gallery__item-card" key={index}>
            <img
              src={item.src}
              className="masonry__img"
              alt={`${item.title} — ${item.location}`}
              style={{ width: "100%", display: "block", borderRadius: "10px" }}
            />
            <div className="gallery__caption">
              <h6>{item.title}</h6>
              <span>{item.location}</span>
            </div>
          </div>
        ))}
      </Masonry>
    </ResponsiveMasonry>
  );
};

export default MasonryImagesGallery;
