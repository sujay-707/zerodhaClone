import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src="media/images/largestBroker.svg" />
        </div>
        <div className="col-6">
          <h1>Largest Stock Broker in India</h1>
          <p className="text-muted fs-5">
            Trusted by over <strong>2+ million clients</strong> across India, we
            provide reliable stock market insights, advanced trading tools, and
            seamless investment experiences. Recognized as one of the
            fastest-growing and most trusted platforms in the country.
          </p>
          <div className="row text-muted fs-5">
            <div className="col-sm-6">
              <ul className="list-unstyled">
                <li className="mb-4">
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Futures & Options
                </li>
                <li className="mb-4">
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Commodity Trading
                </li>
                <li className="mb-4">
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Currency Derivatives
                </li>
              </ul>
            </div>

            <div className="col-sm-6">
              <ul className="list-unstyled">
                <li className="mb-4">
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Equity Investments
                </li>
                <li className="mb-4">
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Mutual Funds
                </li>
                <li className="mb-4">
                  <i className="fa-solid fa-check text-success me-2"></i>
                  ETFs & Bonds
                </li>
              </ul>
            </div>
          </div>
          <img src="media/images/pressLogos.png" />
        </div>
      </div>
    </div>
  );
}

export default Awards;
