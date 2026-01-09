import React from "react";

function Brokerage() {
  return (
    <div className="container border-top">

      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Charges Breakdown</h1>
        <p className="text-muted fs-5">
          Detailed view of brokerage and statutory charges
        </p>
      </div>

      <div className="row g-4">

        {/* Equity Delivery */}
        <div className="col-md-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Equity Delivery</h5>

              <p><strong>Brokerage:</strong> ₹0 (Free)</p>
              <p><strong>STT:</strong> 0.1% on buy & sell</p>
              <p><strong>Transaction:</strong><br />
                NSE: 0.00297%<br />
                BSE: 0.00375%
              </p>
              <p><strong>GST:</strong> 18%</p>
              <p><strong>SEBI:</strong> ₹10 / crore</p>
              <p><strong>Stamp Duty:</strong> 0.015% or ₹1500 / crore (buy)</p>
            </div>
          </div>
        </div>

        {/* Equity Intraday */}
        <div className="col-md-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Equity Intraday</h5>

              <p><strong>Brokerage:</strong> 0.03% or ₹20/order</p>
              <p><strong>STT:</strong> 0.025% (sell)</p>
              <p><strong>Transaction:</strong><br />
                NSE: 0.00297%<br />
                BSE: 0.00375%
              </p>
              <p><strong>GST:</strong> 18%</p>
              <p><strong>SEBI:</strong> ₹10 / crore</p>
              <p><strong>Stamp Duty:</strong> 0.003% or ₹300 / crore (buy)</p>
            </div>
          </div>
        </div>

        {/* F&O – Futures */}
        <div className="col-md-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">F&O – Futures</h5>

              <p><strong>Brokerage:</strong> 0.03% or ₹20/order</p>
              <p><strong>STT:</strong> 0.02% (sell)</p>
              <p><strong>Transaction:</strong><br />
                NSE: 0.00173%<br />
                BSE: ₹0
              </p>
              <p><strong>GST:</strong> 18%</p>
              <p><strong>SEBI:</strong> ₹10 / crore</p>
              <p><strong>Stamp Duty:</strong> 0.002% or ₹200 / crore (buy)</p>
            </div>
          </div>
        </div>

        {/* F&O – Options */}
        <div className="col-md-3">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">F&O – Options</h5>

              <p><strong>Brokerage:</strong> ₹20/order</p>
              <p><strong>STT:</strong><br />
                0.125% on exercised options<br />
                0.1% on sell (premium)
              </p>
              <p><strong>Transaction:</strong><br />
                NSE: 0.03503% (premium)<br />
                BSE: 0.0325% (premium)
              </p>
              <p><strong>GST:</strong> 18%</p>
              <p><strong>SEBI:</strong> ₹10 / crore</p>
              <p><strong>Stamp Duty:</strong> 0.003% or ₹300 / crore (buy)</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Brokerage;
