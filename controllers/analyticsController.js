const Product = require("../models/product");

const getRecommendations = async (req, res) => {
    try {
        const products = await Product.find().limit(5);

        res.status(200).json({
            message: "Product recommendations generated successfully",
            source: "Recommendation System",
            recommendations: products
        });
    } catch (error) {
        res.status(500).json({
            message: "Error generating recommendations",
            error: error.message
        });
    }
};

module.exports = {
    getRecommendations
};