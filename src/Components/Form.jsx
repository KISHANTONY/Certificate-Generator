import React, { useState } from "react";
import { TextField, Typography, Box, Grid, Button, Avatar } from "@mui/material";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase"; 

function Form({ formdata, setFormData,setFinish }) {
  const [leftSignature, setLeftSignature] = useState(null);
  const [rightSignature, setRightSignature] = useState(null);

  const handleLeftUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLeftSignature(reader.result);
        setFormData({ ...formdata, leftSignature: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRightUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setRightSignature(reader.result);
        setFormData({ ...formdata, rightSignature: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // if (!formdata.name || !formdata.message || !formdata.leftname || !formdata.rightname) {
    //   alert("⚠️ Please fill out all fields before generating the certificate.");
    //   return;
    // }
    try {
      const docRef = await addDoc(collection(db, "certificates"), formdata);
      setFormData({ ...formdata, id: docRef.id });
      alert("✅ Certificate added successfully!");
      setFinish(true)

    } catch (error) {
      console.error("Error adding certificate: ", error);
    }
  };
  

  return (
    <div>
<Box
      sx={{
        maxWidth: 650,
        mx: "auto",
        mt: 5,
        p: 4,
        border:4,
        borderColor: 'gray',
        borderRadius: 3,
        boxShadow: 3,
        backgroundColor: "grey",
        height: "600px",          
        overflowY: "auto",
      }}
    >
      <Typography
        variant="h5"
        textAlign="center"
        gutterBottom
        sx={{ fontWeight: 600 }}
      >
        Certificate Details
      </Typography>


 <Grid item xs={12}>
<Typography variant="subtitle1" gutterBottom>
            Select Type
          </Typography>
  <TextField
    select
    
    label="Select"
    SelectProps={{ native: true }}
    variant="outlined"
    value={formdata.type || ""}
    onChange={(e) => setFormData({ ...formdata, type: e.target.value })}
  >
    <option value=""></option>
    <option value="Participation">Participation</option>
    <option value="Appreciation">Appreciation</option>
    <option value="Completion">Completion</option>
    <option value="Excellence">Excellence</option>
  </TextField>
</Grid>
      <Grid container spacing={2}>
        
        {/* Recipient Name */}
        <Grid item xs={12}>
        <Typography variant="subtitle1" gutterBottom>
        Recipient Name
          </Typography>
          <TextField
            fullWidth
            label="Recipient Name"
            variant="outlined"
            value={formdata.name}
            onChange={(e) =>
              setFormData({ ...formdata, name: e.target.value })
            }
          />
        </Grid>


<Grid item xs={12}>
  <Typography variant="subtitle1" gutterBottom>
    Message
  </Typography>

  <TextField
    select
    fullWidth
    label="Select a Message"
    SelectProps={{ native: true }}
    variant="outlined"
    value={formdata.message}
    onChange={(e) =>
      setFormData({ ...formdata, message: e.target.value })
    }
    sx={{ mb: 2 }}
  >
    <option value=""></option>
    <option value="For outstanding performance and dedication.">
      For outstanding performance and dedication.
    </option>
    <option value="In recognition of successful completion of the program.">
      In recognition of successful completion of the program.
    </option>
    <option value="For valuable contribution and teamwork.">
      For valuable contribution and teamwork.
    </option>
    <option value="In appreciation of your active participation.">
      In appreciation of your active participation.
    </option>
  </TextField>

  <TextField
    fullWidth
    label="Or write a custom message"
    multiline
    rows={3}
    variant="outlined"
    value={formdata.message}
    onChange={(e) =>
      setFormData({ ...formdata, message: e.target.value })
    }
  />
</Grid>


        {/* Left Signature Upload */}
        <Grid item xs={6} >
          <Typography variant="subtitle1" gutterBottom>
            Left Signature
          </Typography>

          {leftSignature && (
            <Avatar
              src={leftSignature}
              alt="Left Signature"
              variant="square"
              sx={{
                width: 150,
                height: 80,
                mx: "auto",
                mb: 1,
                border: "1px solid #ccc",
              }}
            />
          )}

          <Button variant="outlined" component="label" fullWidth>
            Upload Left Signature
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleLeftUpload}
            />
          </Button>

          <TextField
            fullWidth
            label="Left Signature Name"
            variant="outlined"
            value={formdata.leftname}
            onChange={(e) =>
              setFormData({ ...formdata, leftname: e.target.value })
            }
            sx={{ mt: 2 }}
          />
        </Grid>

        {/* Right Signature Upload */}
        <Grid item xs={6} >
          <Typography variant="subtitle1" gutterBottom>
            Right Signature
          </Typography>

          {rightSignature && (
            <Avatar
              src={rightSignature}
              alt="Right Signature"
              variant="square"
              sx={{
                width: 150,
                height: 80,
                mx: "auto",
                mb: 1,
                border: "1px solid #ccc",
              }}
            />
          )}

          <Button variant="outlined" component="label" fullWidth>
            Upload Right Signature
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleRightUpload}
            />
          </Button>

          <TextField
            fullWidth
            label="Right Signature Name"
            variant="outlined"
            value={formdata.rightname}
            onChange={(e) =>
              setFormData({ ...formdata, rightname: e.target.value })
            }
            sx={{ mt: 2 }}
          />
        </Grid>

        {/* Submit Button */}
        <Grid item xs={12}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 3, py: 1 }}
            onClick={handleSubmit}
          >
            Generate Certificate
          </Button>
        </Grid>
      </Grid>
    </Box>
    </div>
    
  );
}

export default Form;
