import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/WelcomePage.css";

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        
        <span className="welcome-badge">
          Techy Jaunt Group 5
        </span>

        <h1 className="welcome-title">
          Welcome to Our Solution Creating Platform
        </h1>

        <p className="welcome-description">
          We are working on a solution platform for artisans to connect to unlimited members who need their skills and get paid awesomely with both users and artisans protected from any kind of risk.
        </p>

        <div className="welcome-action-container">
          <button
            onClick={() => navigate('/signuploginpage')}
            className="welcome-button"
          >
            Get Started &rarr;
          </button>
        </div>

      </div>
    </div>
  );
}

export default WelcomePage;