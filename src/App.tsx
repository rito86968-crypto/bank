
import './App.css'

function App() {
  return (
    <section className="page">
      <div className="leftside">
        <div className="title">
          <img className="logo" src="/neuralite-logo.svg" alt="logo" />
          <h1>Upgrade to Plus</h1>
          <p>Upgrade today and take your AI-powered productivity to the next level.</p>
        </div>

        <div className="name">
          <h3>Billed to</h3>
          <input className="names" type="text" placeholder="Enter first & last name" />
        </div>

        <div className="payment">
          <h3>Payment Details</h3>
          <div className="paymentmetods">
            <button className="buttons selected">
              <span className="iconBox"><img src="/atm-card.svg" alt="credit" /></span>
              <h2>Credit Card</h2>
            </button>
            <button className="buttons">
              <span className="iconBox"><img src="/bank.svg" alt="bank" /></span>
              <h2>Bank Transfer</h2>
            </button>
            <button className="buttons">
              <span className="iconBox"><img src="/point-card.svg" alt="points" /></span>
              <h2>Points</h2>
            </button>
          </div>
        </div>

        <div className="name">
          <h3>Email Address</h3>
          <input className="names" type="email" placeholder="Enter email address" />
        </div>

        <div className="extraInfo">
          <div className="country">
            <h3>Country</h3>
            <select className="name2">
              <option>Finland</option>
              <option>Spain</option>
              <option>England</option>
            </select>
          </div>
          <div className="postal">
            <h3>Postal code</h3>
            <input className="name2" type="number" placeholder="00270" />
          </div>
        </div>

        <div className="buttons2">
          <button className="cancel">Cancel</button>
          <button className="subscribe">Subscribe</button>
        </div>
      </div>

      <div className="rightside">
        <div className="planPanel">
          <p className="planTitle">Starter Plan</p>
          <button className="planOption selected">
            <span className="radio" />
            <div>
              <p>Pay monthly</p>
              <span>$20 / Month / Member</span>
            </div>
          </button>
          <button className="planOption">
            <span className="radio" />
            <div>
              <p>Pay annual</p>
              <span>$16 / Month / Member</span>
            </div>
          </button>
        </div>

        <div className="totalPanel">
          <div className="totalRow">
            <p>Total</p>
            <p className="totalValue">$20 / Month</p>
          </div>
          <p className="notice">
            This environment is for demonstration purposes only. Please refrain from entering any actual sensitive data.
          </p>
        </div>

        <div className="decorBox" />
      </div>
    </section>
  )
}

export default App
