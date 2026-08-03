import React from 'react';

function EscrowPaymentScreen({ jobDetails = { trade: 'Plumbing', amount: 15000 }, onPaymentComplete }) {
  return (
    <div className="screen-card">
      <h2 className="screen-title">Checkout & Escrow</h2>

      <div className="escrow-summary">
        <div className="summary-row">
          <span>Service Type:</span>
          <strong>{jobDetails.trade}</strong>
        </div>
        <div className="summary-row">
          <span>Escrow Deposit Amount:</span>
          <strong>₦{jobDetails.amount.toLocaleString()}</strong>
        </div>
      </div>

      <div className="escrow-badge">
        <span style={{ fontSize: '18px' }}>🛡️</span>
        <p className="badge-text">
          <strong>Escrow Guarantee:</strong> Payment is <strong>held until job complete</strong> to protect both party funds.
        </p>
      </div>

      <button
        type="button"
        onClick={() => onPaymentComplete && onPaymentComplete()}
        className="btn-primary"
      >
        Fund Escrow (₦{jobDetails.amount.toLocaleString()})
      </button>
    </div>
  );
}

export default EscrowPaymentScreen;