import React, { useState } from "react";
import { Form, FormControl } from "react-bootstrap";
import "./Navbar.css";

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const products = [
    "Milk",
    "Mango",
    "Strawberry",
    "Rice",
    "Bread",
    "Butter",
    "Cherry",
    "Chicken",
    "Cheese",
    "Chocolate",
    "Chips",
    "Carrot",
    "Cucumber",
    "Coffee",
    "Cornflakes",
  ];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.length >= 3) {
      const filtered = products.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  return (
    <>
      <div className="navbar-wrapper">
        <nav className="navbar navbar-expand-lg bg-light shadow-sm">
          <div className="container-fluid d-flex align-items-center justify-content-between px-4">
            <div className="d-flex align-items-center">
              <button className="navbar-toggler me-2" type="button">
                <span className="navbar-toggler-icon"></span>
              </button>
              <a className="navbar-brand fw-bold text-primary" href="#">
                MegaMart
              </a>
            </div>

            <div
              className="search-area mx-3 flex-grow-1"
              style={{ maxWidth: "400px" }}
            >
              <div className="d-none d-md-block">
                <Form className="d-flex">
                  <div className="search-wrapper w-100">
                    <FormControl
                      type="search"
                      placeholder="Search essentials, groceries and more..."
                      className="me-2"
                      value={searchTerm}
                      onChange={handleSearchChange}
                    />
                    {suggestions.length > 0 && (
                      <ul className="search-suggestions list-group mt-2">
                        {suggestions.map((item, idx) => (
                          <li key={idx} className="list-group-item">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                    <i
                      className="bi bi-search search-icon"
                      onClick={() => console.log("Searching for:", searchTerm)}
                    ></i>
                  </div>
                </Form>
              </div>

              <div className="d-block d-md-none">
                {!showSearch ? (
                  <button
                    className="btn btn-light border"
                    onClick={() => setShowSearch(true)}
                  >
                    <i className="bi bi-search" style={{ color: "#007bff" }} />
                  </button>
                ) : (
                  <Form className="d-flex">
                    <div className="search-wrapper w-100">
                      <FormControl
                        type="search"
                        placeholder="Search essentials, groceries and more..."
                        className="me-2"
                        value={searchTerm}
                        onChange={handleSearchChange}
                      />
                      {suggestions.length > 0 && (
                        <ul className="search-suggestions list-group mt-2">
                          {suggestions.map((item, idx) => (
                            <li key={idx} className="list-group-item">
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                      <i
                        className="bi bi-search search-icon"
                        onClick={() =>
                          console.log("Searching for:", searchTerm)
                        }
                      ></i>
                    </div>
                    <button
                      className="btn btn-outline-primary"
                      onClick={() => setShowSearch(false)}
                    >
                      close
                    </button>
                  </Form>
                )}
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <div
                className="nav-item d-flex align-items-center text-primary"
                style={{ cursor: "pointer" }}
              >
                <i
                  className="bi bi-person-fill me-1"
                  style={{ fontSize: "1.2rem" }}
                ></i>
                <span style={{ color: "black" }}>Sign Up / Sign In</span>
              </div>

              <div
                className="nav-item d-flex align-items-center text-warning"
                style={{ cursor: "pointer" }}
              >
                <i
                  className="bi bi-cart-fill me-1"
                  style={{ fontSize: "1.2rem" }}
                ></i>
                <span style={{ color: "black" }}>Cart</span>
              </div>
            </div>
          </div>
        </nav>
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

export default Navbar;
