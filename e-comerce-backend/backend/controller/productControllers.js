const Product = require("../models/Product");

const getProducts = async (req, res) => {

 try {
    // Extract the 'search' keyword from the URL query parameters
    const keyword = req.query.search 
      ? {
          name: {
            $regex: req.query.search,
            $options: "i", // "i" makes the search case-insensitive
          },
        }
      : {};

    // Find products based on the keyword (or return all if no keyword)
    const products = await Product.find({ ...keyword });
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};



const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  getProducts,
  getProductById,
};
