import React, { useState } from "react";

function Diagnosis() {
  const [file, setFile] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [modelType, setModelType] = useState("brain");
  const [advice, setAdvice] = useState("");

  // FIXED FUNCTION
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please upload an image first!");
      return;
    }

    setLoading(true);
    setPrediction(null);
    setAdvice("");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("model_type", modelType);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict/", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setPrediction(data.prediction);
        setConfidence(data.confidence);
        setAdvice(data.advice);
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      alert("Failed to fetch prediction.");
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-pink-50">

      {/* 🔹 SIDEBAR */}
      <div className="w-64 bg-pink-100 p-4 shadow-lg">
        <h2 className="text-xl font-bold text-pink-700 mb-6">
          MedAI Pro
        </h2>

        <ul className="space-y-4 text-pink-700 font-medium">
          <li className="bg-pink-200 p-2 rounded">Dashboard</li>
          <li>Brain Tumor</li>
          <li>Covid / Pneumonia</li>
          
        </ul>

        <div className="mt-10">
          <p className="text-sm text-gray-600">Model Accuracy</p>
          <p className="text-sm">Brain: 98.7%</p>
          <p className="text-sm">Covid: 96%</p>
        </div>
      </div>

      {/* 🔹 MAIN CONTENT */}
      <div className="flex-1 p-6">

        {/* HEADER */}
        <h1 className="text-3xl font-bold text-pink-700 mb-6">
          Welcome to Multiple Diagnosis System
        </h1>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded shadow text-center">
            <h2 className="text-xl font-bold text-pink-600">2</h2>
            <p className="text-sm">Models</p>
          </div>

          <div className="bg-white p-4 rounded shadow text-center">
            <h2 className="text-xl font-bold text-pink-600">97%</h2>
            <p className="text-sm">Accuracy</p>
          </div>

          <div className="bg-white p-4 rounded shadow text-center">
            <h2 className="text-xl font-bold text-pink-600">&lt;2s</h2>
            <p className="text-sm">Prediction Time</p>
          </div>
        </div>

        {/* MODEL CARDS */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          {/* BRAIN */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h3 className="text-lg font-semibold text-pink-700">
              Brain Tumor Detection
            </h3>
            <p className="text-sm text-gray-600">
              Classifies Glioma, Meningioma, Pituitary, No Tumor
            </p>
            <button
              onClick={() => setModelType("brain")}
              className="mt-3 bg-pink-400 text-white px-3 py-1 rounded"
            >
              Select
            </button>
          </div>

          {/* COVID */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h3 className="text-lg font-semibold text-pink-700">
              Covid Detection
            </h3>
            <p className="text-sm text-gray-600">
              Classifies Normal, Covid, Pneumonia
            </p>
            <button
              onClick={() => setModelType("covid")}
              className="mt-3 bg-pink-400 text-white px-3 py-1 rounded"
            >
              Select
            </button>
          </div>
        </div>

        {/* 🔹 UPLOAD SECTION */}
        <div className="bg-white p-6 rounded-xl shadow max-w-lg">

          <h2 className="text-xl font-semibold text-pink-700 mb-4">
            Upload Image
          </h2>

          <input type="file" onChange={handleFileChange} />

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mt-4 w-40 rounded"
            />
          )}

          <button
            onClick={handleSubmit}
            className="mt-4 w-full bg-pink-500 text-white py-2 rounded"
          >
            {loading ? "Processing..." : "Predict"}
          </button>

          {/* RESULT */}
          {prediction && (
            <div className="mt-4">
              <h3>Prediction: {prediction}</h3>
              <p>Confidence: {(confidence * 100).toFixed(2)}%</p>
            </div>
          )}

          {/* ADVICE */}
          {advice && (
            <div className="mt-4 bg-pink-100 p-3 rounded">
              <h3>AI Advice</h3>
              <p>{advice}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Diagnosis;