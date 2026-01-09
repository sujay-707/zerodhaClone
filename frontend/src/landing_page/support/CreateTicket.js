import React from "react";

function CreateTicket() {
  return (
    <div className="container my-5">

      {/* Search Bar */}
      <div className="mb-5">
        <div className="input-group input-group-lg shadow-sm">
          <span className="input-group-text bg-white">
            <i className="fa-solid fa-magnifying-glass text-muted"></i>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search for help articles, topics, or questions..."
          />
        </div>
      </div>

      {/* My Tickets */}
      <div className="mb-5 text-center">
        <button className="btn btn-primary border">My Tickets</button>
        <p className="text-muted">
          Example: How do I open my account? How do I activate F&O?
        </p>
      </div>

      {/* Accordion */}
      <div className="accordion accordion-flush" id="supportAccordion">

        {/* Account Opening */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#accountOpening"
            >
              <i className="fa-solid fa-user-plus me-3 text-primary"></i>
              Account Opening
            </button>
          </h2>
          <div
            id="accountOpening"
            className="accordion-collapse collapse show"
            data-bs-parent="#supportAccordion"
          >
            <div className="accordion-body">
              <ul className="list-unstyled text-muted">
                <li><a href="#" className="text-decoration-none d-block py-1">Resident Individual</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Minor</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Non Resident Indian (NRI)</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Company, Partnership, HUF & LLP</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Your Profile */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#profile"
            >
              <i className="fa-solid fa-id-card me-3 text-primary"></i>
              Your Profile
            </button>
          </h2>
          <div
            id="profile"
            className="accordion-collapse collapse"
            data-bs-parent="#supportAccordion"
          >
            <div className="accordion-body">
              <ul className="list-unstyled text-muted">
                <li><a href="#" className="text-decoration-none d-block py-1">Account modification</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Client Master Report (CMR) & DP</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Nomination</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Transfer & conversion of securities</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Trading & Investments */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#trading"
            >
              <i className="fa-solid fa-chart-line me-3 text-primary"></i>
              Trading & Investments
            </button>
          </h2>
          <div
            id="trading"
            className="accordion-collapse collapse"
            data-bs-parent="#supportAccordion"
          >
            <div className="accordion-body">
              <ul className="list-unstyled text-muted">
                <li><a href="#" className="text-decoration-none d-block py-1">IPO</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Trading FAQs</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Margin Trading Facility (MTF)</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Charts and orders</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Alerts and Nudges</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Funds & Banking */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#funds"
            >
              <i className="fa-solid fa-wallet me-3 text-primary"></i>
              Funds & Banking
            </button>
          </h2>
          <div
            id="funds"
            className="accordion-collapse collapse"
            data-bs-parent="#supportAccordion"
          >
            <div className="accordion-body">
              <ul className="list-unstyled text-muted">
                <li><a href="#" className="text-decoration-none d-block py-1">Add money</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Withdraw money</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">Add bank accounts</a></li>
                <li><a href="#" className="text-decoration-none d-block py-1">eMandates</a></li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CreateTicket;
