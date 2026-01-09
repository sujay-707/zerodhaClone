import React from "react";

function Footer() {
  return (
    <footer>
      <div className="container border-top mt-5 pt-5">

        {/* Top Footer */}
        <div className="row mb-5">

          {/* Logo & Copyright */}
          <div className="col-md-3">
            <img
              src="media/images/logo.svg"
              alt="Zerodha Logo"
              className="img-fluid mb-3"
              style={{ maxWidth: "150px" }}
            />
            <p className="text-muted fs-6">
              © 2010 – 2025, Zerodha Broking Ltd. <br />
              All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div className="col-md-3">
            <p className="fw-semibold">Company</p>
            <a href="/account" className="d-block text-decoration-none text-muted mb-2">Account</a>
            <a href="/open-demat-account" className="d-block text-decoration-none text-muted mb-2">Open demat account</a>
            <a href="/nri-demat-account" className="d-block text-decoration-none text-muted mb-2">NRI demat account</a>
            {/* <a href="/commodity" className="d-block text-decoration-none text-muted mb-2">Commodity</a>
            <a href="/dematerialisation" className="d-block text-decoration-none text-muted mb-2">Dematerialisation</a>
            <a href="/fund-transfer" className="d-block text-decoration-none text-muted mb-2">Fund transfer</a>
            <a href="/mtf" className="d-block text-decoration-none text-muted mb-2">MTF</a>
            <a href="/minor-demat-account" className="d-block text-decoration-none text-muted mb-2">Minor demat account</a>
            <a href="/referral-program" className="d-block text-decoration-none text-muted">Referral program</a> */}
          </div>

          {/* Support */}
          <div className="col-md-3">
            <p className="fw-semibold">Support</p>
            <a href="#" className="d-block text-decoration-none text-muted mb-2">Contact us</a>
            <a href="#" className="d-block text-decoration-none text-muted mb-2">Support portal</a>
            <a href="#" className="d-block text-decoration-none text-muted mb-2">FAQs</a>
            <a href="#" className="d-block text-decoration-none text-muted">Status</a>
          </div>

          {/* Account */}
          <div className="col-md-3">
            <p className="fw-semibold">Account</p>
            <a href="#" className="d-block text-decoration-none text-muted mb-2">Login</a>
            <a href="#" className="d-block text-decoration-none text-muted mb-2">Signup</a>
            <a href="#" className="d-block text-decoration-none text-muted">Pricing</a>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="fs-6 text-muted">
          <p>
            Zerodha Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration
            no.: INZ000031633. CDSL/NSDL: Depository services through Zerodha
            Broking Ltd. – SEBI Registration no.: IN-DP-431-2019.
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock broker. KYC is a one-time
            exercise while dealing in securities markets.
          </p>

          <p>
            As a business, we do not provide stock tips or authorize anyone to
            trade on behalf of others. Please beware of fraudulent claims.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
