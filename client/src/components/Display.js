import { useState } from "react";
import "./Display.css";

const Display = ({ contract, account }) => {
  const [data, setData] = useState([]);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    try {
      setLoading(true);

      const user = address === "" ? account : address;
      const images = await contract.display(user);

      setData([...images]);
    } catch (err) {
      alert("No files found or access denied");
    } finally {
      setLoading(false);
    }
  };

  const copyLink = (link) => {
    navigator.clipboard.writeText(link);
    alert("Link copied!");
  };

  return (
    <div className="displayContainer">
      <h2>📁 My Drive</h2>

      <div className="searchBox">
        <input
          placeholder="Enter wallet address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <button onClick={getData}>
          {loading ? "Loading..." : "Get Files"}
        </button>
      </div>

      {data.length === 0 && !loading && (
        <p className="empty">No files to display</p>
      )}

      <div className="grid">
        {data.map((item, i) => (
          <div className="card" key={i}>
            <img src={item} alt="file" />

            <div className="actions">
              <a href={item} target="_blank" rel="noreferrer">
                ⬇ Download
              </a>

              <button onClick={() => copyLink(item)}>
                🔗 Copy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Display;