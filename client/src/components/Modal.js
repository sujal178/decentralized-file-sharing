import { useEffect, useState } from "react";
import "./Modal.css";

const Modal = ({ setModalOpen, contract }) => {
  const [address, setAddress] = useState("");
  const [accessList, setAccessList] = useState([]);

  useEffect(() => {
    const loadAccessList = async () => {
      if (!contract) return;

      try {
        const list = await contract.shareAccess();
        setAccessList(list);
      } catch (err) {
        console.log(err);
      }
    };

    loadAccessList();
  }, [contract]);

  const sharing = async () => {
    if (!address) {
      alert("Enter wallet address");
      return;
    }

    try {
      const tx = await contract.allow(address);
      await tx.wait();

      alert("Access Granted Successfully");
      setModalOpen(false);
    } catch (err) {
      console.log(err);
      alert("Transaction Failed");
    }
  };

  return (
    <div className="modalBackground">
      <div className="modalContainer">

        <h2>Share Access</h2>

        <input
          type="text"
          className="address"
          placeholder="Enter Wallet Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <br />
        <br />

        <select id="selectNumber">
          <option>People With Access</option>

          {accessList.map((item, index) => (
            <option key={index}>
              {item.user} {item.access ? "(Allowed)" : "(Removed)"}
            </option>
          ))}

        </select>

        <br />
        <br />

        <button id="cancelBtn" onClick={() => setModalOpen(false)}>
          Cancel
        </button>

        <button onClick={sharing}>
          Share
        </button>

      </div>
    </div>
  );
};

export default Modal;