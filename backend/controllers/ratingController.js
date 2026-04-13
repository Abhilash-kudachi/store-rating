import Rating from "../models/Rating.js";

export const submitRating = async (req, res) => {
  const { storeId, rating } = req.body;

  let existing = await Rating.findOne({
    user: req.user.id,
    store: storeId,
  });

  if (existing) {
    existing.rating = rating;
    await existing.save();
  } else {
    await Rating.create({
      user: req.user.id,
      store: storeId,
      rating,
    });
  }

  res.json({ msg: "Rating Saved" });
};