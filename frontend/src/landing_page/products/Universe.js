import React from "react";

function Universe() {
  return (
    <div className="container my-5 text-center">

      {/* Header */}
      <div className="mb-5">
        <h1 className="fw-bold">The Zerodha Universe</h1>
        <p className="mt-3 fs-4 text-muted">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      {/* Universe Grid */}
      <div className="row">

        <div className="col-md-4 mb-5 px-4">
          <img
            src="media/images/smallcaselogo.png"
            alt="Smallcase"
            className="img-fluid mb-3"
            style={{ maxWidth: "60%" }}
          />
          <p className="text-muted fs-5">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks and ETFs.
          </p>
        </div>

        <div className="col-md-4 mb-5 px-4">
          <img
            src="media/images/dittoLogo.png"
            alt="Ditto"
            className="img-fluid mb-3"
            style={{ maxWidth: "35%" }}
          />
          <p className="text-muted fs-5">
            Our asset management venture creating simple and transparent index
            funds to help you save for your goals.
          </p>
        </div>

        <div className="col-md-4 mb-5 px-4">
          <img
            src="media/images/sensibullLogo.svg"
            alt="Sensibull"
            className="img-fluid mb-3"
            style={{ maxWidth: "60%" }}
          />
          <p className="text-muted fs-5">
            Options trading platform to create strategies, analyze positions,
            and track data like open interest and FII/DII activity.
          </p>
        </div>

        <div className="col-md-4 mb-5 px-4">
          <img
            src="media/images/streakLogo.png"
            alt="Streak"
            className="img-fluid mb-3"
            style={{ maxWidth: "35%" }}
          />
          <p className="text-muted fs-5">
            Systematic trading platform to create and backtest strategies
            without coding.
          </p>
        </div>

        <div className="col-md-4 mb-5 px-4">
          <img
            src="media/images/zerodhaFundhouse.png"
            alt="Zerodha Fund House"
            className="img-fluid mb-3"
            style={{ maxWidth: "60%" }}
          />
          <p className="text-muted fs-5">
            Asset management company offering low-cost index funds to help you
            invest efficiently.
          </p>
        </div>

        <div className="col-md-4 mb-5 px-4">
          <img
            src="media/images/goldenpiLogo.png"
            alt="GoldenPi"
            className="img-fluid mb-3"
            style={{ maxWidth: "60%" }}
          />
          <p className="text-muted fs-5">
            Platform for investing in fixed-income instruments like bonds and
            debentures.
          </p>
        </div>

      </div>

      {/* CTA Button */}
      <div className="mt-4">
        <button className="btn btn-primary px-4 py-2 fs-5">
          Sign up for free
        </button>
      </div>

    </div>
  );
}

export default Universe;
