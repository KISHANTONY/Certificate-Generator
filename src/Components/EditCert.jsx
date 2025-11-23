import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import { FaEdit } from "react-icons/fa";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

function EditCert({ formdata, setFormData }) {
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 450,
    maxHeight: "80vh",
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    overflowY: "auto",
    p: 4,
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleInputChange = (field, value) => {
    setFormData({ ...formdata, [field]: value });
  };
  async function updateCertificate(formdata) {
    if (!formdata.id) {
      alert("❌ Cannot update: No certificate ID found.");
      return;
    }
  
    try {
      const docRef = doc(db, "certificates", formdata.id);
      await updateDoc(docRef, formdata);
      handleClose()
      alert("✅ Certificate updated successfully!");
  
    } catch (error) {
      console.error("Error updating certificate:", error);
    }
  }
  return (
    <div>
      {/* Edit Icon */}
      <button
        onClick={handleOpen}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Edit Certificate
      </button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="edit-certificate-title"
        aria-describedby="edit-certificate-description"
      >
        <Box sx={style}>
          <Typography id="edit-certificate-title" variant="h6" component="h2" mb={2}>
            Edit Certificate Details
          </Typography>

          <div className="flex flex-col gap-3">
            {/* Recipient Name */}
            <TextField
              label="Recipient Name"
              variant="outlined"
              value={formdata.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              fullWidth
            />

            {/* Message */}
            <TextField
              label="Message"
              variant="outlined"
              multiline
              rows={3}
              value={formdata.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              fullWidth
            />

            {/* Left Signature Name */}
            <TextField
              label="Left Signature Name"
              variant="outlined"
              value={formdata.leftname}
              onChange={(e) => handleInputChange("leftname", e.target.value)}
              fullWidth
            />

            {/* Right Signature Name */}
            <TextField
              label="Right Signature Name"
              variant="outlined"
              value={formdata.rightname}
              onChange={(e) => handleInputChange("rightname", e.target.value)}
              fullWidth
            />

            {/* Update Button */}
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
              onClick={() => updateCertificate(formdata)}            >
              Done
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default EditCert;
