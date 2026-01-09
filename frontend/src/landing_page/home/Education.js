import React from "react";

function Education() {
  return (
    <div className="container mt-5 border">
      <div className="row">
        <div className="col-6">
            <img src="media/images/education.svg"/>
        </div>

        <div className="col-6">
          <h1 className="">Free and <b>Open Market </b> education</h1>
          <p className="fs-5 text-muted mb-0">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="#" className="text-primary text-decoration-none fs-5">
            Varsity
            <i className="fa-solid fa-arrow-right ms-1"></i>
          </a>
        
          <p className="fs-5 text-muted mt-5">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="#" className="text-primary text-decoration-none fs-5">
            Trading - QnA
            <i className="fa-solid fa-arrow-right ms-1"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
