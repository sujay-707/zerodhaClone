import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 text-center text-center ">
        <h1>Price / Charges</h1>
        <h3 className="text-muted fs-5">List of all charges and taxes</h3>
        <h3 className="text-muted fs-5">
          Free equity Investment - and Flat 20 today and F&O trades
        </h3>
      </div>

      <div className="row text-center">
        <div className="col-4">
          <img src="media/images/pricing0.svg" />
          <h1>Free equity delivery</h1>
          <p>
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.  
          </p>
        </div>
        <div className="col-4">
          <img src="media/images/intradayTrades.svg" />
          <h1>Intraday Trades</h1>
          <p>
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-4">
          <img src="media/images/pricing0.svg" />
          <h1>Free direct MF </h1>
          <p>
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
