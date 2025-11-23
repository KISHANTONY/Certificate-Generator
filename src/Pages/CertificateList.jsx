import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { Link } from "react-router-dom";

function CertificateList() {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    const fetchCerts = async () => {
      const snapshot = await getDocs(collection(db, "certificates"));
      const data = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));
      setCerts(data);
    };

    fetchCerts();
  }, []);


  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this certificate?");
    if (!confirmDelete) return;

    await deleteDoc(doc(db, "certificates", id));

    setCerts((prev) => prev.filter((cert) => cert.id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Your Certificates</h2>

      {certs.length === 0 ? (
        <p>No certificates created yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {certs.map((cert) => (
    <div
      key={cert.id}
      className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 w-72 mx-auto"
    >
      {/* Certificate Link */}
      <Link to={`/certificate/${cert.id}`} className="block mb-4">
        <div className="flex flex-col mb-3">
          <h3 className="font-semibold text-xl text-gray-900">{cert.name}</h3>
          <p className="text-sm text-gray-500">{cert.type}</p>
        </div>

        {/* Small Thumbnail Box */}
        <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center border">
          <span className="text-gray-500 text-sm">Preview</span>
        </div>

        <p className="text-xs mt-2 text-gray-400">Click to open</p>
      </Link>

      {/* Delete Button */}
      <button
        onClick={() => handleDelete(cert.id)}
        className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg font-medium hover:bg-red-600 transition-all duration-300"
      >
        Delete
      </button>
    </div>
  ))}
</div>

      )}
    </div>
  );
}

export default CertificateList;
