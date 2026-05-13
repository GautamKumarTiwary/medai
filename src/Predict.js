import React, { useState } from "react";
import axios from "axios";

const Predict = () => {
  const [features, setFeatures] = useState("");
  const [prediction, setPrediction] = useState(null);

  const handlePredict = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", {
        features: features.split(",").map(Number), // Convert input to array of numbers
      });
      setPrediction(response.data.prediction);
    } catch (error) {
      console.error("Error making prediction:", error);
      setPrediction("Error in prediction!");
    }
  };

  return (
    <div>
      <h2>ML Model Prediction</h2>
      <input
        type="text"
        placeholder="Enter comma-separated features"
        value={features}
        onChange={(e) => setFeatures(e.target.value)}
      />
      <button onClick={handlePredict}>Predict</button>
      {prediction !== null && <p>Prediction: {JSON.stringify(prediction)}</p>}
    </div>
  );
};

export default Predict;
