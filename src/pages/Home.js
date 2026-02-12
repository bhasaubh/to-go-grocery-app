import React from "react";

function Home() {
  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <span className="badge">Smart Grocery Assistant</span>

          <h1 className="hero-title">
            Welcome to <span className="brand">To-Go Grocery</span>
          </h1>

          <p className="hero-subtitle">
            Shop smarter, compare prices, track pantry items, avoid allergens,
            and reduce food waste — all in one simple place.
          </p>

          <div className="hero-actions">
            <button className="btn primary">Start Shopping</button>
            <button className="btn secondary">Explore Features</button>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <p className="stat-number">Save</p>
              <p className="stat-text">Money</p>
            </div>
            <div className="stat-card">
              <p className="stat-number">Track</p>
              <p className="stat-text">Pantry</p>
            </div>
            <div className="stat-card">
              <p className="stat-number">Avoid</p>
              <p className="stat-text">Allergens</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-header">
              <div className="dot red" />
              <div className="dot yellow" />
              <div className="dot green" />
            </div>

            <div className="visual-body">
              <p className="visual-title">Live Price Comparison</p>
              <p className="visual-desc">
                Find the lowest price across retailers instantly.
              </p>

              <div className="price-list">
                <div className="price-row">
                  <span>Milk (1L)</span>
                  <span className="price">$2.20</span>
                </div>
                <div className="price-row">
                  <span>Bread</span>
                  <span className="price">$1.80</span>
                </div>
                <div className="price-row best">
                  <span>Eggs (12)</span>
                  <span className="price">$3.10</span>
                </div>
              </div>

              <div className="hint">
                ✅ Recommended retailer highlighted for best value.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2 className="section-title">What you can do with To-Go Grocery</h2>
        <p className="section-subtitle">
          Everything you need to plan smarter shopping and stay organized.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="icon">🔍</div>
            <h3>Search Items</h3>
            <p>Search any grocery item and view retailers with current pricing.</p>
          </div>

          <div className="feature-card">
            <div className="icon">🎯</div>
            <h3>Smart Filters</h3>
            <p>Filter by budget, in-stock availability, vegan/vegetarian, and more.</p>
          </div>

          <div className="feature-card">
            <div className="icon">🧾</div>
            <h3>Shopping List</h3>
            <p>Build and manage lists from selected items, stores, and priorities.</p>
          </div>

          <div className="feature-card">
            <div className="icon">🧠</div>
            <h3>Allergy-Safe Shopping</h3>
            <p>Store allergies/sensitivities and avoid risky ingredients automatically.</p>
          </div>

          <div className="feature-card">
            <div className="icon">📦</div>
            <h3>Pantry Tracking</h3>
            <p>Track what you already have, expiry dates, and reduce food waste.</p>
          </div>

          <div className="feature-card">
            <div className="icon">💸</div>
            <h3>Budget Goals</h3>
            <p>Set spending goals and stay on track with price comparison insights.</p>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="cta">
        <div className="cta-card">
          <h2>Ready to shop smarter?</h2>
          <p>
            Create your profile, set your goals, and start comparing prices in seconds.
          </p>
          <button className="btn primary">Create Account</button>
        </div>
      </section>

      {/* ✅ Styles inside the same file (professional & clean) */}
      <style>{`
        .home-page {
          min-height: 100vh;
          background: radial-gradient(circle at top, #f4f7ff, #ffffff 55%);
          padding: 40px 20px 80px;
          font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          color: #0f172a;
        }

        /* HERO */
        .hero {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 30px;
          align-items: center;
        }

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
          }
        }

        .badge {
          display: inline-block;
          background: #eef2ff;
          color: #3730a3;
          padding: 8px 12px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 13px;
          border: 1px solid #e0e7ff;
        }

        .hero-title {
          font-size: 48px;
          line-height: 1.1;
          margin: 14px 0 12px;
          letter-spacing: -1px;
        }

        .brand {
          color: #2563eb;
        }

        .hero-subtitle {
          font-size: 16px;
          line-height: 1.7;
          max-width: 520px;
          color: #475569;
          margin-bottom: 20px;
        }

        .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }

        .btn {
          border: none;
          cursor: pointer;
          padding: 12px 16px;
          border-radius: 12px;
          font-weight: 700;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          font-size: 14px;
        }

        .btn:active {
          transform: scale(0.98);
        }

        .btn.primary {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: white;
          box-shadow: 0 10px 20px rgba(37, 99, 235, 0.25);
        }

        .btn.primary:hover {
          box-shadow: 0 16px 30px rgba(37, 99, 235, 0.35);
        }

        .btn.secondary {
          background: #ffffff;
          color: #0f172a;
          border: 1px solid #e2e8f0;
          box-shadow: 0 10px 20px rgba(15, 23, 42, 0.05);
        }

        .btn.secondary:hover {
          box-shadow: 0 16px 30px rgba(15, 23, 42, 0.08);
        }

        .hero-stats {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .stat-card {
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(10px);
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 12px 14px;
          min-width: 110px;
          box-shadow: 0 12px 30px rgba(15, 23, 42, 0.06);
        }

        .stat-number {
          font-weight: 800;
          font-size: 14px;
          margin: 0;
          color: #1d4ed8;
        }

        .stat-text {
          margin: 2px 0 0;
          font-size: 13px;
          color: #475569;
        }

        /* HERO VISUAL */
        .hero-visual {
          display: flex;
          justify-content: flex-end;
        }

        .visual-card {
          width: 100%;
          max-width: 420px;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
          overflow: hidden;
        }

        .visual-header {
          display: flex;
          gap: 8px;
          padding: 14px 16px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 999px;
        }
        .dot.red { background: #ef4444; }
        .dot.yellow { background: #f59e0b; }
        .dot.green { background: #22c55e; }

        .visual-body {
          padding: 16px;
        }

        .visual-title {
          margin: 0;
          font-weight: 800;
          font-size: 15px;
        }

        .visual-desc {
          margin: 6px 0 14px;
          color: #64748b;
          font-size: 13px;
          line-height: 1.6;
        }

        .price-list {
          display: grid;
          gap: 10px;
        }

        .price-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 12px;
          border-radius: 12px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          font-size: 13px;
        }

        .price-row.best {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
        }

        .price {
          font-weight: 800;
          color: #0f172a;
        }

        .hint {
          margin-top: 12px;
          font-size: 12px;
          color: #475569;
          background: #f1f5f9;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        /* FEATURES */
        .features {
          max-width: 1100px;
          margin: 70px auto 0;
          text-align: center;
        }

        .section-title {
          font-size: 28px;
          margin: 0;
          letter-spacing: -0.5px;
        }

        .section-subtitle {
          margin: 10px auto 26px;
          max-width: 700px;
          color: #64748b;
          line-height: 1.7;
          font-size: 15px;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        @media (max-width: 900px) {
          .feature-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .feature-grid {
            grid-template-columns: 1fr;
          }
        }

        .feature-card {
          text-align: left;
          background: rgba(255, 255, 255, 0.85);
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          padding: 18px 16px;
          box-shadow: 0 14px 40px rgba(15, 23, 42, 0.06);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .feature-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 55px rgba(15, 23, 42, 0.09);
        }

        .feature-card .icon {
          font-size: 22px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          width: 42px;
          height: 42px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }

        .feature-card h3 {
          margin: 0 0 8px;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: -0.2px;
        }

        .feature-card p {
          margin: 0;
          color: #64748b;
          line-height: 1.6;
          font-size: 13.5px;
        }

        /* CTA */
        .cta {
          max-width: 1100px;
          margin: 60px auto 0;
          display: flex;
          justify-content: center;
        }

        .cta-card {
          width: 100%;
          background: linear-gradient(135deg, #2563eb, #1e40af);
          color: white;
          padding: 28px;
          border-radius: 22px;
          box-shadow: 0 22px 60px rgba(37, 99, 235, 0.35);
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .cta-card h2 {
          margin: 0;
          font-size: 22px;
          font-weight: 900;
        }

        .cta-card p {
          margin: 0;
          opacity: 0.92;
          line-height: 1.6;
          max-width: 650px;
          font-size: 14px;
        }

        .cta-card .btn.primary {
          width: fit-content;
          background: white;
          color: #1e40af;
          box-shadow: 0 16px 35px rgba(0, 0, 0, 0.18);
        }
      `}</style>
    </div>
  );
}

export default Home;
