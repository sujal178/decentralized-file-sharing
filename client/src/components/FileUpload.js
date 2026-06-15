import { useState } from "react";
import axios from "axios";
import "./FileUpload.css";

function FileUpload({ contract, provider }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    if (!contract || !provider) {
      alert("Wallet not connected");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(
        "https://api.pinata.cloud/pinning/pinFileToIPFS",
        formData,
        {
          headers: {
            pinata_api_key: "ebd6320636fc6795a030",
            pinata_secret_api_key: "a687c1c1da746b1dd0e3e1b3fb64b7624cd12eea83106613c0c1a1774938f410",
          },
        }
      );

      const fileURL = `https://gateway.pinata.cloud/ipfs/${res.data.IpfsHash}`;

      const signer = provider.getSigner();
      await contract.connect(signer).add(fileURL);

      alert("File Uploaded Successfully");

      setFile(null);
    } catch (err) {
      console.log(err);
      alert("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="uploadBox">
      <h3>📤 Upload File</h3>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}

export default FileUpload;