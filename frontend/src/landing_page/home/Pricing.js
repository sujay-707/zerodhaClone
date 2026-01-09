import React from "react";

function Pricing() {
  return (
    <div className="container mt-5">
      <div className="row text-center align-items-stretch">

        {/* Left Pricing Info */}
        <div className="col-md-4 border rounded p-4">
          <h1 className="fw-bold mb-3">Unbeatable Pricing</h1>

          <p className="fs-5 text-muted mb-4">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>

          <a href="#" className="text-primary text-decoration-none fs-5">
            See Pricing
            <i className="fa-solid fa-arrow-right ms-1"></i>
          </a>
        </div>

        {/* Spacer */}
        <div className="col-md-2"></div>

        {/* Right Price Cards */}
        <div className="col-md-6">
          <div className="row g-3">

            <div className="col-md-6">
              <div className="border rounded p-4 h-100">
                <h1 className="fw-bold">₹0</h1>
                <p className="fs-5 text-muted mb-0">
                  Free Equity and Account Creation
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded p-4 h-100">
                <h1 className="fw-bold">₹20</h1>
                <p className="fs-5 text-muted mb-0">
                  Mutual Funds, Intraday and F&amp;O
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;
