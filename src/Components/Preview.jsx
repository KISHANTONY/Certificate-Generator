import React from "react";
import "../App.css";
import { FaArrowLeft } from "react-icons/fa";
import { FaRegFileImage } from "react-icons/fa"; 
import { Link } from "react-router-dom";
import html2canvas from "html2canvas";
import EditCert from "./EditCert";
import { useLocation } from "react-router-dom";
function Preview({ formdata, finish, setFormData }) {
  const location = useLocation();
  const templateId = location.state?.templateId || "1";
  const templateImages = {
    "1": "/cet.jpg",
    "2": "/cet2.jpg",
    "3": "/cet3.jpg",
  };
  
  const templateImage = templateImages[templateId];
  const downloadCV = async () => {
    try {
      const input = document.getElementById("certificate");
      if (!input) return;

      const canvas = await html2canvas(input, { scale: 2 });
      const imgUrl = canvas.toDataURL("image/png");

      const link = document.createElement("a");
      link.href = imgUrl;
      link.download = "certificate.png";
      link.click();
    } catch (error) {
      console.error("Error in downloadCV:", error);
    }
  };

  return (
    <div className="relative w-full flex flex-col items-center px-4">
  
      {finish && (
        <div className="w-full max-w-5xl bg-white shadow-md rounded-lg p-4 mt-4 flex flex-wrap items-center justify-between gap-3">
  
=          <div className="flex gap-3">
            <Link
              to="/"
              className="px-4 py-2 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900"
            >
              Home
            </Link>
  
            <Link
              to="/certificates"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
            >
              Previous Certificates
            </Link>
          </div>
  
          <div className="flex gap-3">
            <EditCert formdata={formdata} setFormData={setFormData} />
  
            <button
              onClick={downloadCV}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 
                         text-white px-4 py-2 rounded-lg text-sm font-semibold"
            >
              <FaRegFileImage size={18} />
              Download
            </button>
          </div>
  
        </div>
      )}
  
      <div className="certificate-preview shadow-2xl border border-gray-300 mt-6"  id="certificate">
        <img src={templateImage} alt="certificate" className="certificate-bg" />
  
        <div className="text-overlay" style={{ pointerEvents: "none" }}>
          {formdata.type && (
            <h3
              className="certificate-type"
              style={{
                marginTop: "130px",
                color: "grey",
                fontSize: "30px",
                fontWeight: "600"
              }}
            >
              of {formdata.type}
            </h3>
          )}
  
          <h2 className="recipient-name">{formdata.name || "Name Here"}</h2>
  
          <p className="message">
            {formdata.message ||
              "Honoring your dedication and engagement throughout this special program."}
          </p>
  
          <div className="signatures mt-10">
            <div className="signature-section">
              {formdata.leftSignature && (
                <img
                  src={formdata.leftSignature}
                  alt="Left Signature"
                  className="signature-image"
                />
              )}
              <span>{formdata.leftname || "Left Signature"}</span>
            </div>
  
            <div className="signature-section">
              {formdata.rightSignature && (
                <img
                  src={formdata.rightSignature}
                  alt="Right Signature"
                  className="signature-image"
                />
              )}
              <span>{formdata.rightname || "Right Signature"}</span>
            </div>
          </div>
        </div>
      </div>
  
    </div>
  );
  
}

export default Preview;
