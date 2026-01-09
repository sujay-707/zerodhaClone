import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container my-5 py-4">
      <div className="row align-items-center">

        {/* Left Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "90%" }}
          />
        </div>

        {/* Right Content */}
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">{productName}</h2>

          <p className="fs-5 text-muted mb-4">
            {productDescription}
          </p>

          {/* Links */}
          <div className="d-flex gap-4 fs-5 mb-4">
            {tryDemo && (
              <a href={tryDemo} className="text-primary text-decoration-none">
                Try Demo
                <i className="fa-solid fa-arrow-right ms-1"></i>
              </a>
            )}

            {learnMore && (
              <a href={learnMore} className="text-primary text-decoration-none">
                Learn More
                <i className="fa-solid fa-arrow-right ms-1"></i>
              </a>
            )}
          </div>

          {/* Store Buttons (Optional) */}
          {(googlePlay || appStore) && (
            <div className="d-flex gap-3">
              {googlePlay && (
                <img
                  src={googlePlay}
                  alt="Get it on Google Play"
                  style={{ height: "42px" }}
                />
              )}
              {appStore && (
                <img
                  src={appStore}
                  alt="Download on App Store"
                  style={{ height: "42px" }}
                />
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default RightSection;
