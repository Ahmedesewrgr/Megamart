import React from "react";
import "./CategoryBar.css";

const categories = [
  "Groceries",
  "Premium Fruits",
  "Home & Kitchen",
  "Fashion",
  "Electronics",
  "Beauty",
  "Home Improvement",
  "Sports, Toys & Luggage",
];

const CategoryBar = () => {
  return (
    <>
      <div className="category-bar bg-white shadow-sm">
        <div className="container-fluid d-flex flex-wrap justify-content-start px-4 py-2 gap-3">
          {categories.map((cat, index) => (
            <div key={index} className="category-item">
              <div className="category-content">
                <span>{cat}</span>
                <i className="bi bi-chevron-down text-primary"></i>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          width: "100vw",
          height: "1px",
          backgroundColor: "#ddd",
          position: "relative",
          left: "50%",
          transform: "translateX(-50%)",
          margin: 0,
        }}
      ></div>
    </>
  );
};

export default CategoryBar;
