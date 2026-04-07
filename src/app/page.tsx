"use client";

import { useState, useEffect } from "react";
import { RecaptchaV1 } from "../components/recaptcha-v1";

const BTC_PRICE_2010 = 0.008;
const BTC_AMOUNT = 5;

type Phase = "faucet" | "confirmed" | "popup";

export default function Home() {
  const [address, setAddress] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [confirmedAddress, setConfirmedAddress] = useState("");
  const [phase, setPhase] = useState<Phase>("faucet");
  const [currentBtcPrice, setCurrentBtcPrice] = useState<number | null>(null);

  useEffect(function fetchPrice() {
    fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd")
      .then((r) => r.json())
      .then((data) => {
        const price = data?.bitcoin?.usd;
        if (typeof price === "number") {
          setCurrentBtcPrice(price);
        }
      })
      .catch(() => {
        setCurrentBtcPrice(68000);
      });
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (address.trim() === "") return;

    setConfirmedAddress(address);
    setPhase("confirmed");

    // Show the faithful inline confirmation for 3 seconds, then show popup
    setTimeout(() => {
      setPhase("popup");
    }, 3000);
  }

  const price = currentBtcPrice ?? 103000;
  const valueToday = BTC_AMOUNT * price;
  const valueThen = BTC_AMOUNT * BTC_PRICE_2010;

  const totalValue = 19700 * price;
  const totalDisplay =
    totalValue >= 1_000_000_000
      ? `$${(totalValue / 1_000_000_000).toFixed(1)} billion`
      : `$${(totalValue / 1_000_000).toFixed(0)} million`;

  return (
    <>
      {/* Original faucet layout */}
      <div className="title">
        <h1>Free Bitcoins</h1>
      </div>

      <div className="leftNav">
        <p>&#x0e3f;750 available</p>
        <ul>
          <li>Other Sites:</li>
          <li>
            <a href="https://bitcoin.org">Bitcoin.org</a>
          </li>
          <li>
            <a href="https://web.archive.org/web/20100703032414/https://www.bitcoinmarket.com/">
              Bitcoin Market
            </a>
          </li>
        </ul>
      </div>

      <div className="main">
        <h2>Get Bitcoins from the Bitcoin Faucet</h2>

        {phase === "confirmed" || phase === "popup" ? (
          <p><b>5 bitcoins sent to {confirmedAddress}!</b></p>
        ) : (
          <form onSubmit={handleSubmit}>
            <p>
              I&apos;m giving away 5 bitcoins per visitor; just solve the
              &quot;captcha&quot; then enter your Bitcoin Receiving address and
              press Get&nbsp;Some:
            </p>

            {/* reCAPTCHA v1 replica (exact red theme) */}
            <RecaptchaV1
              value={captchaInput}
              onChange={setCaptchaInput}
            />

            <p style={{ marginTop: 20, fontSize: "85%" }}>
              <label htmlFor="address">Your Bitcoin Address:</label>
              <input
                id="address"
                type="text"
                name="address"
                maxLength={35}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                style={{ marginLeft: 4, marginRight: 4, fontSize: "inherit" }}
              />
              <input type="submit" value="Get Some!" style={{ fontSize: "inherit" }} />
            </p>
          </form>
        )}

        <h2>What are Bitcoins?</h2>
        <p>
          Bitcoins are a new kind of money. They aren&apos;t created or
          controlled by a government (like dollars or euros), they&apos;re
          created and controlled by anybody who wants to be part of the Bitcoin
          payment network. Visit the{" "}
          <a href="https://bitcoin.org">Bitcoin.org</a> website for all the
          geeky details.
        </p>

        <h2>How do I get a Bitcoin Receiving Address?</h2>
        <p>
          Download and install the Bitcoin program from{" "}
          <a href="https://bitcoin.org">www.bitcoin.org</a>. At the top of its
          main window it will show you Your Bitcoin Address.
        </p>

        <h2>I&apos;ve got Bitcoins; how can I help?</h2>
        <p>
          Send them to the Bitcoin Faucet at address{" "}
          <code>
            <b>15VjRaDX9zpbA8LVnbrCAFzrVzN7ixHNsC</b>
          </code>{" "}
          and they&apos;ll be given away. It may take up to 30 minutes for your
          donation to be added to the amount available.
        </p>

        <h2>What&apos;s the catch?</h2>
        <p>
          No catch-- I want Bitcoin to be successful, so I created this little
          service to give you a few coins to start with.
          <br />{" "}
          <a href="mailto:gavinandresen@gmail.com">-- gavin</a>
        </p>
      </div>

      <div className="footer">
        Originally created by{" "}
        <a href="https://en.wikipedia.org/wiki/Gavin_Andresen">
          Gavin Andresen
        </a>{" "}
        | Replica by{" "}
        <a href="https://www.bitcoinrewards.app">Bitcoin Rewards</a> | Design:{" "}
        <a href="https://web.archive.org/web/20100703032414/http://www.yomena.de/">
          www.yomena.de
        </a>{" "}
        | Photo:{" "}
        <a href="https://www.flickr.com/photos/21804434@N02/3638000219/">
          mira66
        </a>{" "}
        | CC:
        <a href="https://creativecommons.org/licenses/by/2.0/deed.en">
          Attribution
        </a>
      </div>

      {/* Pop-up overlay */}
      {phase === "popup" && (
        <div className="overlay" onClick={() => setPhase("popup")}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <h2>That 5 BTC you just claimed?</h2>
            <div className="popup-stats">
              <div className="popup-stat">
                <span className="popup-stat-label">Worth in 2010</span>
                <span className="popup-stat-value small">${valueThen.toFixed(2)}</span>
              </div>
              <div className="popup-stat">
                <span className="popup-stat-label">Worth today</span>
                <span className="popup-stat-value">${valueToday.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
              </div>
            </div>
            <p className="popup-context">
              This is a replica of Gavin Andresen&apos;s Bitcoin Faucet, which ran
              from 2010 to 2013 and gave away 19,700 BTC for free — worth
              {" "}{totalDisplay} today.
            </p>
            <p className="satoshi-quote-big">
              &ldquo;An excellent choice of a first project.&rdquo;
            </p>
            <p className="satoshi-quote-attr">— Satoshi Nakamoto, June 2010</p>
            <div className="popup-divider" />
            <h3>The faucet is gone. Earning bitcoin isn&apos;t.</h3>
            <p className="popup-pitch">
              Today, you can earn bitcoin from high-quality,
              Bitcoin-aligned businesses.
            </p>
            <a
              href="https://www.bitcoinrewards.app/shop"
              className="cta-button"
            >
              Browse Bitcoin Rewards
            </a>
            <button
              className="popup-close"
              onClick={() => {
                setPhase("faucet");
                setAddress("");
                setCaptchaInput("");
              }}
            >
              &larr; Back to the faucet
            </button>
          </div>
        </div>
      )}
    </>
  );
}
