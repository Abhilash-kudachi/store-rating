import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function RateStore() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    rating: 1,
  });

  const handleSubmit = async () => {
    try {
      // 1️⃣ Create store
      const storeRes = await API.post("/stores", {
        name: form.name,
        address: form.address,
      });

      const storeId = storeRes.data._id;

      // 2️⃣ Submit rating
      await API.post("/ratings", {
        storeId,
        rating: form.rating,
      });

      alert("Store & Rating Added ✅");

      // 3️⃣ Redirect to list
      navigate("/stores");

    } catch (err) {
      alert("Error ❌");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Add Store & Rate ⭐</h1>

      <input
        placeholder="Store Name"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />
      <br /><br />

      <input
        placeholder="Address"
        onChange={(e) =>
          setForm({ ...form, address: e.target.value })
        }
      />
      <br /><br />

      <select
        onChange={(e) =>
          setForm({ ...form, rating: Number(e.target.value) })
        }
      >
        {[1,2,3,4,5].map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>

      <br /><br />

      <button onClick={handleSubmit}>
        Submit Rating
      </button>
    </div>
  );
}