import React, { useState } from "react";
import { uploadFile } from "../FileService/FileService";

function FileUpload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    try {
      const res = await uploadFile(file);
      setMessage(res.data);
    } catch (err) {
      setMessage("Error uploading file");
    }
  };

  return (
    <div>
      <div>Upload a File</div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
      <p>{message}</p>
    </div>
  );
}

export default FileUpload;
