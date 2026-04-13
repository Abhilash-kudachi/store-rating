import Store from "../models/Store.js";
import Rating from "../models/Rating.js";

// ========================================
// ✅ GET ALL STORES (with ratings)
// ========================================
export const getStores = async (req, res) => {
  try {
    const stores = await Store.find();

    const result = await Promise.all(
      stores.map(async (store) => {

        // ⭐ Get all ratings for this store
        const ratings = await Rating.find({ store: store._id });

        // ⭐ Calculate average rating
        const avgRating =
          ratings.length > 0
            ? (
                ratings.reduce((sum, r) => sum + r.rating, 0) /
                ratings.length
              ).toFixed(1)
            : 0;

        // ⭐ Get current logged-in user's rating
        const userRating = await Rating.findOne({
          store: store._id,
          user: req.user.id,
        });

        return {
          _id: store._id,
          name: store.name,
          address: store.address,
          averageRating: avgRating,
          userRating: userRating ? userRating.rating : null,
        };
      })
    );

    res.status(200).json(result);

  } catch (err) {
    console.error("GET STORES ERROR:", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

// ========================================
// ✅ CREATE STORE
// ========================================
export const createStore = async (req, res) => {
  try {
    const { name, address } = req.body;

    // 🔍 Validation
    if (!name || !address) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    // 🔍 Optional: prevent duplicate store
    const existing = await Store.findOne({ name, address });
    if (existing) {
      return res.status(400).json({ msg: "Store already exists" });
    }

    const store = await Store.create({
      name,
      address,
    });

    res.status(201).json(store);

  } catch (err) {
    console.error("CREATE STORE ERROR:", err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};