import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Stores() {
  const [stores, setStores] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await API.get("/stores");
      setStores(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const rateStore = async (storeId, rating) => {
    try {
      await API.post("/ratings", { storeId, rating });
      fetchStores(); // refresh after rating
    } catch (err) {
      alert("Rating failed ❌");
    }
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      
      {/* 🔥 Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Store Listings 🏬</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {/* 📦 Store List */}
      {stores.map((store) => (
        <div
          key={store._id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            margin: "15px 0",
            padding: "15px",
            background: "#fff",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          {/* 🏪 Store Info */}
          <h3>{store.name}</h3>
          <p>{store.address}</p>

          {/* ⭐ Ratings */}
          <p><strong>⭐ Overall Rating:</strong> {store.averageRating || 0}</p>
          <p>
            <strong>Your Rating:</strong>{" "}
            {store.userRating ? store.userRating : "Not Rated"}
          </p>

          {/* ⭐ Submit / Update Rating */}
          <div>
            <p>Rate this store:</p>
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                onClick={() => rateStore(store._id, num)}
                style={{
                  marginRight: "5px",
                  padding: "5px 10px",
                  cursor: "pointer",
                }}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}