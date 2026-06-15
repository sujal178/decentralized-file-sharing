import { useEffect, useState } from "react";
import { ethers } from "ethers";
import Upload from "./contracts/Upload.json";

import FileUpload from "./components/FileUpload";
import Display from "./components/Display";
import Modal from "./components/Modal";

import "./App.css";

function App() {
  const [account, setAccount] = useState("");
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const CONTRACT_ADDRESS = "0x0B306BF915C4d645ff596e518fAf3F9669b97016";

  useEffect(() => {
    const init = async () => {
      try {
        if (!window.ethereum) {
          alert("Install MetaMask");
          return;
        }

        const provider = new ethers.providers.Web3Provider(window.ethereum);

        // FIX: prevent duplicate wallet popup
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });

        if (accounts.length === 0) {
          await provider.send("eth_requestAccounts", []);
        }

        const signer = provider.getSigner();
        const account = await signer.getAddress();

        const contractInstance = new ethers.Contract(
          CONTRACT_ADDRESS,
          Upload.abi,
          signer
        );

        setProvider(provider);
        setAccount(account);
        setContract(contractInstance);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  if (loading) {
    return <div className="loader">Loading Web3 App...</div>;
  }

  return (
    <div className="app">
      <div className="navbar">
        <h2>📁 Decentralized Drive</h2>

        <div className="walletBox">
          <p>Connected Wallet</p>
          <span>{account}</span>
        </div>

        <button onClick={() => setModalOpen(true)}>Share Access</button>
      </div>

      <div className="container">
        <FileUpload contract={contract} provider={provider} />
        <Display contract={contract} account={account} />
      </div>

      {modalOpen && (
        <Modal setModalOpen={setModalOpen} contract={contract} />
      )}
    </div>
  );
}

export default App;