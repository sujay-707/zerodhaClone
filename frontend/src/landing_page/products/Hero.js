import React from "react";

function Hero() {
  return (
    <div className="container mt-5">

      {/* Header */}
      <div className="text-center">
        <h1 className="fw-bold">Zerodha Products</h1>

        <h2 className="fs-4 text-muted mb-4">
          Sleek, modern, and intuitive trading platforms
        </h2>

        <p className="fs-5 mb-5">
          Check out our investment{" "}
          <a href="/product" className="text-primary text-decoration-none">
            offerings →
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
