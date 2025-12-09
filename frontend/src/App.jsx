import React from 'react';
import ApplicationForm from './components/ApplicationForm';
import Dashboard from './components/Dashboard';
import './styles.css';

export default function App() {
  return (
    <div className="page">
      <div className="shell">
       <header className="header">
  <img src="/hdfc-logo.png" alt="HDFC Bank" className="logo" />
  <div className="top-border"></div>

  <div className="header-center">
    <h1 className="title">SME RFT Pre-Screen</h1>
    <p className="subtitle">
      Simple pre-screening for small & medium enterprise loan requests
    </p>
  </div>
</header>



        <main className="layout">
          <section className="card form-card">
            <ApplicationForm />
          </section>

          <section className="card table-card">
            <Dashboard />
          </section>
        </main>
        <footer className="footer">
  Powered by <span>HDFC Bank</span>
</footer>

      </div>
    </div>
  );
}
