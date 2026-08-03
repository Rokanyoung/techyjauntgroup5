import React, { useState } from 'react';

function OTPScreen({ onSuccess }) {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [loading, setLoading] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 800);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onSuccess) onSuccess({ token: 'mock-auth-token' });
    }, 800);
  };

  return (
    <div className="screen-card">
      <h2 className="screen-title">
        {step === 'phone' ? 'Enter Phone Number' : 'Verify Security Code'}
      </h2>
      {step === 'phone' ? (
        <form onSubmit={handleSendOtp}>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              required
              placeholder="08012345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="form-input"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Sending Code...' : 'Send Verification Code'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <div className="form-group">
            <label className="form-label">6-Digit OTP</label>
            <input
              type="text"
              maxLength={6}
              required
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="form-input otp-input"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Verifying...' : 'Confirm OTP'}
          </button>
        </form>
      )}
    </div>
  );
}

export default OTPScreen;