import React, { useState } from "react";
import axios from "axios";

const UploadImage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [prediction, setPrediction] = useState("");

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setPrediction(`Prediction: ${response.data.prediction}, Confidence: ${response.data.confidence.toFixed(2)}`);
    } catch (error) {
      console.error("Error uploading image:", error);
      setPrediction("Error in prediction!");
    }
  };

  return (
    <div>
      <h2>Brain Tumor Detection</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload & Predict</button>
      {prediction && <p>{prediction}</p>}
    </div>
  );
};

export default UploadImage;
