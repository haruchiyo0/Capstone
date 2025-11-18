const express = require("express");
const router = express.Router();
const ML = require("../ml/loader");

router.post("/predict", (req, res) => {
  res.json(ML.predict(req.body));
});

module.exports = router;
