import { useState } from "react";
import "./Modal.css";

const Modal = ({ contract, setModalOpen }) => {
  const [address, setAddress] = useState("");

  const shareAccess = async () => {
    try {
      if (!address) {
        alert("Enter address first");
        return;
      }

      console.log("Sharing access to:", address);

      const tx = await contract.allow(address);
      await tx.wait();

      alert("Access Granted");
      setModalOpen(false);

    } catch (err) {
      console.log("FULL ERROR:", err);

      // 🔥 SHOW REAL ERROR MESSAGE
      alert(err?.reason || err?.message || "Transaction failed");
    }
  };

  return (
    <div className="modalBackground">
      <div className="modalContainer">

        <h3>Share Access</h3>

        <input
          type="text"
          placeholder="Enter wallet address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <button onClick={shareAccess}>
          Give Access
        </button>

        <button onClick={() => setModalOpen(false)}>
          Close
        </button>

      </div>
    </div>
  );
};

export default Modal;