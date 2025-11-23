import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import Preview from "../Components/Preview";

function CertificateView() {
  const { id } = useParams();
  const [formdata, setFormData] = useState(null);

  useEffect(() => {
    const fetchOne = async () => {
      const docRef = doc(db, "certificates", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setFormData({
          id: docSnap.id,
          ...docSnap.data(),
        });
      } else {
        console.log("No such document!");
      }
    };

    fetchOne();
  }, [id]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      {formdata ? (
        <Preview
          formdata={formdata}
          setFormData={setFormData}
          finish={true}
        />
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default CertificateView;
