const Weather = require("../models/Weather");

// Admin: fetch all cities
exports.getAllCities = async (req, res) => {
  res.json(await Weather.find());
};

// User/Admin: search by city
exports.getCity = async (req, res) => {
  res.json(await Weather.findOne({ city: req.params.city }));
};

// Admin: add city
exports.addCity = async (req, res) => {
  res.json(await Weather.create(req.body));
};

// Admin: update city
exports.updateCity = async (req, res) => {
  res.json(
    await Weather.findByIdAndUpdate(req.params.id, req.body, { new: true })
  );
};

// Admin: delete city
exports.deleteCity = async (req, res) => {
  await Weather.findByIdAndDelete(req.params.id);
  res.json({ message: "City deleted" });
};
