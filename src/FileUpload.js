// src/FileUpload.js
import React, { useState } from 'react';
import axios from 'axios';

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]); // Ensure that file is being set properly
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!file) {
      setError('Please select a file first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file); // Use the `file` state here

    setLoading(true); // Set loading to true when request starts
    setError(''); // Clear any previous errors

    try {
      // Send the request to the backend
      const response = await axios.post('http://127.0.0.1:5000/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // Ensure response.data exists
      if (response && response.data) {
        setPrediction(response.data); // Assuming you are storing the prediction in state
      } else {
        setError('No prediction data received.');
      }
    } catch (err) {
      console.error('Error in prediction request:', err);  // Log the error for debugging
      setError('Error in prediction! ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  return (
    <div>
      <h2>Brain Tumor Detection</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" onChange={handleFileChange} />
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Upload and Predict'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {prediction && (
        <div>
          <h3>Prediction: {prediction.prediction}</h3>
          <p>Confidence: {prediction.confidence}</p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
