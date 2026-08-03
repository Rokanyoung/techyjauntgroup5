import React, { useState } from 'react';
import "../../styles/UserSignup.css";

function UserSignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    trade: 'Plumbing',
    idNumber: '',
  });
  const [images, setImages] = useState([]);

  const handleImageChange = (e) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted registration for ${formData.name} with ID: ${formData.idNumber} and ${images.length} images.`);
  };

  return (
    <div className="screen-card">
      <h2 className="screen-title">User Onboarding</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            required
            className="form-input"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">NIN / Identification Number</label>
          <input
            type="text"
            required
            placeholder="11-digit NIN"
            className="form-input"
            onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Upload ID</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
            className="form-input-image"
          />
          <p className="file-hint">{images.length} file(s) selected</p>
        </div>

        <button type="submit" className="btn-primary">
          Complete Registration
        </button>
      </form>
    </div>
  );
}

export default UserSignupPage;