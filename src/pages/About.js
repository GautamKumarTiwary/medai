function About() {
  return (
    <div className="p-6 max-w-5xl mx-auto text-gray-800">

      <h1 className="text-3xl font-bold text-pink-700 mb-6">
        About Project
      </h1>

      {/* INTRODUCTION */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          Introduction
        </h2>
        <p>
          This project is an AI-based multi-disease diagnosis system designed to
          detect diseases like Brain Tumor, COVID-19, and Pneumonia using deep
          learning models. It integrates Vision Transformer (ViT), Generative AI,
          and full-stack web technologies to provide accurate predictions and
          medical guidance.
        </p>
      </section>

      {/* OBJECTIVE */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          Objective
        </h2>
        <ul className="list-disc ml-6">
          <li>Detect multiple diseases using AI models</li>
          <li>Provide real-time predictions from medical images</li>
          <li>Assist users with AI-generated medical advice</li>
          <li>Store prediction data using MongoDB</li>
        </ul>
      </section>

      {/* TECHNOLOGIES */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          Technologies Used
        </h2>
        <ul className="list-disc ml-6">
          <li>Frontend: React.js + Tailwind CSS</li>
          <li>Backend: FastAPI</li>
          <li>Database: MongoDB</li>
          <li>Model: Vision Transformer (ViT)</li>
          <li>AI: Generative AI for medical advice</li>
        </ul>
      </section>

      {/* WORKFLOW */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          System Workflow
        </h2>
        <ol className="list-decimal ml-6">
          <li>User uploads medical image (MRI / X-ray)</li>
          <li>Image sent to backend API</li>
          <li>ViT model processes the image</li>
          <li>Prediction and confidence generated</li>
          <li>Result stored in MongoDB</li>
          <li>Generative AI provides medical guidance</li>
        </ol>
      </section>

      {/* BRAIN TUMOR */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          Brain Tumor Detection
        </h2>
        <p>
          The system uses a Vision Transformer (ViT) model trained on MRI images
          to classify brain tumors into Glioma, Meningioma, Pituitary, and No Tumor.
          The model achieves high accuracy and helps in early diagnosis.
        </p>
      </section>

      {/* COVID */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          COVID & Pneumonia Detection
        </h2>
        <p>
          Chest X-ray images are analyzed using a ViT model to classify cases into
          Normal, COVID, and Pneumonia. This helps in rapid screening and diagnosis.
        </p>
      </section>

      {/* MODEL CONVERSION */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          Model Deployment
        </h2>
        <p>
          The trained models are converted into .pth format for efficient deployment.
          These models are loaded in the FastAPI backend to perform real-time predictions.
        </p>
      </section>

      {/* DATABASE */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          Database Integration
        </h2>
        <p>
          MongoDB is used to store prediction results, including image data,
          predicted disease, confidence score, and timestamps. This allows tracking
          and analysis of user data.
        </p>
      </section>

      {/* GEN AI */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          Generative AI Integration
        </h2>
        <p>
          The system uses Generative AI to provide personalized medical guidance,
          precautions, and suggestions for nearby hospitals based on prediction results.
        </p>
      </section>

      {/* RESEARCH */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          Research Contributions
        </h2>
        <ul className="list-disc ml-6">
          <li>Brain Tumor Detection using Vision Transformer</li>
          <li>Multi-Disease Classification (COVID vs Brain Tumor)</li>
          <li>Skin Disease Detection using U-Net (Future Work)</li>
        </ul>
      </section>

      {/* FUTURE */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-pink-600 mb-2">
          Future Scope
        </h2>
        <ul className="list-disc ml-6">
          <li>Add more diseases</li>
          <li>Deploy system on cloud</li>
          <li>Mobile application integration</li>
          <li>Real-time doctor consultation</li>
        </ul>
      </section>

    </div>
  );
}

export default About;