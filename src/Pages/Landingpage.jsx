import React, { useState } from "react";
import { Link } from "react-router-dom";

function Landingpage() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const templates = [
    {
      id: "1",
      img: "/cet.jpg",
    },
    {
      id: "2",
      img: "/cet2.jpg",
    },
    {
      id: "3",
      img: "/cet3.jpg",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white px-6 py-10">
      
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-center leading-tight">
        Certificate Generator
      </h1>

      <p className="text-gray-300 text-center max-w-xl mb-10 text-lg">
        Select a template and start creating your personalized certificate.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10 w-full max-w-4xl">
        {templates.map((temp) => (
          <div
            key={temp.id}
            onClick={() => setSelectedTemplate(temp.id)}
            className={`cursor-pointer rounded-xl overflow-hidden border-4 transition-all duration-300 
              ${
                selectedTemplate === temp.id
                  ? "border-blue-500 shadow-xl"
                  : "border-transparent hover:border-gray-500"
              }`}
          >
            <img
              src={temp.img}
              className="w-full h-50 object-cover"
            />
           
          </div>
        ))}
      </div>

      <Link to={selectedTemplate ? `/cert-generator` : "#"}  state={{ templateId: selectedTemplate }}
>
        <button
          disabled={!selectedTemplate}
          className={`font-semibold py-3 px-10 rounded-full shadow-lg text-white text-lg transition-all duration-300 
          ${
            selectedTemplate
              ? "bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 hover:from-blue-600 hover:to-indigo-700"
              : "bg-gray-600 cursor-not-allowed opacity-50"
          }`}
        >
          Get Started
        </button>
      </Link>
    </div>
  );
}

export default Landingpage;
