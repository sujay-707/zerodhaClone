import React from "react";

function Stats() {
  return (
    <div className="container mt-5 py-4">
      <div className="row align-items-center">

        {/* Left Content */}
        <div className="col-md-6">
          <h1 className="fw-bold mb-4">
            Trust with confidence
          </h1>

          <h2 className="fs-4 fw-semibold mt-4">
            Customer-first always
          </h2>
          <p className="fs-5 mb-4">
            That’s why <strong>1.6+ crore customers</strong> trust Zerodha with
            nearly <strong>₹6 lakh crores</strong> of equity investments,
            making us India’s largest broker and contributing to
            <strong> 15% of daily retail exchange volumes</strong> in India.
          </p>

          <h2 className="fs-4 fw-semibold mt-4">
            No spam or gimmicks
          </h2>
          <p className="fs-5 mb-4">
            No gimmicks, spam, “gamification”, or annoying push notifications.
            High-quality apps that you use at your pace, the way you like.
            That’s our philosophy.
          </p>

          <h2 className="fs-4 fw-semibold mt-4">
            The Zerodha universe
          </h2>
          <p className="fs-5 mb-4">
            Not just an app, but a whole ecosystem. Our investments in
            <strong> 30+ fintech startups</strong> offer you tailored services
            specific to your needs.
          </p>

          <h2 className="fs-4 fw-semibold mt-4">
            Do better with money
          </h2>
          <p className="fs-5">
            With initiatives like <strong>Nudge</strong> and
            <strong> Kill Switch</strong>, we don’t just facilitate transactions,
            but actively help you do better with your money.
          </p>
        </div>

        {/* Right Image + Links */}
        <div className="col-md-6 text-center mt-4 mt-md-0">
          <img
            src="media/images/ecosystem.png"
            alt="Zerodha ecosystem"
            className="img-fluid mb-4"
          />

          <div className="d-flex justify-content-center gap-4 fs-5">
            <a href="#" className="text-primary text-decoration-none">
              Explore our products
              <i className="fa-solid fa-arrow-right ms-1"></i>
            </a>

            <a href="#" className="text-primary text-decoration-none">
              Try Kite demo
              <i className="fa-solid fa-arrow-right ms-1"></i>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Stats;
