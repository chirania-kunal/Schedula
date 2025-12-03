const Category = require('../models/CategorySchema');

exports.addCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.user.id;

    // Check if category already exists
    let existing = await Category.findOne({ user: userId, name });

    if (existing) {
      return res.json({ success: true, data: existing });
    }

    // Create new category
    const category = await Category.create({ user: userId, name });

    return res.status(201).json({ success: true, data: category });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ user: req.user.id });

    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
