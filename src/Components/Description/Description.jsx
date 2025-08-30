import React, { useState } from "react";
import "./Description.css";

const DescriptionBox = () => {
  const [activeTab, setActiveTab] = useState("description");

  const testimonials = [
    {
      id: 1,
      name: "Rahul Sharma",
      img: "https://i.pravatar.cc/60?img=1",
      review: "Really loved the product, great quality and fast delivery.",
      rating: 4,
    },
    {
      id: 2,
      name: "Ananya Singh",
      img: "https://i.pravatar.cc/60?img=2",
      review: "Excellent! Worth every penny. Highly recommend it.",
      rating: 5,
    },
    {
      id: 3,
      name: "Vikram Verma",
      img: "https://i.pravatar.cc/60?img=3",
      review:
        "Good product, but the size was slightly different than expected.",
      rating: 3,
    },
  ];

  return (
    <div className="descriptionbox">
      {/* Tab Navigation */}
      <div className="description-navigator">
        <div
          className={`description-nav-box ${
            activeTab === "description" ? "active" : ""
          }`}
          onClick={() => setActiveTab("description")}
        >
          Description
        </div>
        <div
          className={`description-nav-box ${
            activeTab === "reviews" ? "active" : ""
          }`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "description" && (
        <div className="description_descriptionbox show">
          <p>
            This is a premium product crafted with high-quality materials. It
            offers durability, comfort, and a modern design that fits perfectly
            with your lifestyle. Each piece goes through multiple quality checks
            to ensure customer satisfaction.
          </p>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="description_descriptionbox show testimonial-section">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <img src={t.img} alt={t.name} className="testimonial-img" />
              <div className="testimonial-content">
                <h4>{t.name}</h4>
                <p className="review-text">"{t.review}"</p>
                <div className="stars">
                  {"★".repeat(t.rating)}
                  {"☆".repeat(5 - t.rating)}
                </div>
                <button className="add-to-cart-btn">+ Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DescriptionBox;
