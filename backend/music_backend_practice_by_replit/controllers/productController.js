const User = require("../models/User");
const Product = require("../models/Product");
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");

// @desc GetAll products
// @route GET /products
// @access Public
const allProducts = asyncHandler(async (req, res) => {
    const products = await Product.find().lean();

    if (!products?.length) {
        return res.status(400).json({ message: "No products found" });
    }

    res.json({ products: products });
});

// @desc AddNewProduct product
// @route POST /products
// @access Private
const newProduct = asyncHandler(async (req, res) => {
    const { name, category, price, description, userid } = req.body;

    if (!name || !category || !price || !description || !userid) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findById({ userid }).exec();

    if (!user) {
        return res.status(400).json({ message: "Invalid user" });
    }

    const product = await Product.create({
        name,
        category,
        price,
        description,
        userid,
    });
    res.status(201).json({
        message: `New product created successfully`,
        product: product,
    });
});

// @desc productById product
// @route GET /products/:id
// @access Private
const productById = asyncHandler(async (req, res) => {
    const id = req.params.id;

    if (!id) {
        return res.status(400).json({ message: "Product's id required" });
    }

    const product = await Product.findById(id).exec();

    if (product) {
        res.status(200).json({
            message: `Product fetched successfully`,
            product: product,
        });
    } else {
        res.status(400).json({ message: "Invalid product id" });
    }
});

// @desc UpdateProduct products
// @route PUT /products/:id
// @access Private
const editProduct = asyncHandler(async (req, res) => {
    const { name, category, price, description, userid } = req.body;
    const id = req.params.id;

    const product = await Product.findById(id).exec();

    if (!product) {
        return res.status(400).json({ message: "Invalid product" });
    }

    const user = await User.findById(userid).exec();

    if (!user) {
        return res.status(400).json({ message: "Invalid user" });
    }

    if (!name || !category || !price || !description) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
        id,
        { name, category, price, description, userid },
        { new: true },
    );

    if (!updatedProduct) {
        return res.status(400).json({
            message: "Some error occurred while updating the product",
        });
    }

    res.status(200).json({
        message: `Product updated successfully`,
        product: updatedProduct,
    });
});

// @desc deleteProduct product
// @route DELETE /products/:id
// @access Private
const deleteProduct = asyncHandler(async (req, res) => {
    const id = req.params.id;

    if (!id) {
        return res.status(400).json({ message: "Product's id required" });
    }

    const product = await Product.findById(id).exec();

    if (!product) {
        return res.status(400).json({ message: "Invalid product id" });
    }

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (deletedProduct) {
        res.status(200).json({
            message: `Product deleted successfully`,
            product: deletedProduct,
        });
    } else {
        res.status(400).json({ message: "Invalid product id" });
    }
});

// @desc ratingProduct product
// @route GET /rating
// @access Private
const ratingProduct = asyncHandler(async (req, res) => {
    const id = req.params.id;

    if (!id) {
        return res.status(400).json({ message: "Product's id required" });
    }

    const product = await Product.findById(id).exec();

    if (!product) {
        return res.status(400).json({ message: "Invalid product id" });
    }

    if (product) {
        res.status(200).json({
            message: `Product rating fetch successfully`,
            User_Review: product.userRating,
        });
    } else {
        res.status(400).json({ message: "Invalid product id" });
    }
});

module.exports = {
    allProducts,
    newProduct,
    productById,
    editProduct,
    deleteProduct,
    ratingProduct,
};

// const User = require("../models/User");
// const Product = require("../models/Product");
// const asyncHandler = require("express-async-handler");
// const bcrypt = require("bcrypt");

// // @desc GetAll products
// // @route GET /products
// // @access Public
// const allProducts = asyncHandler(async (req, res) => {

//     const products = await Product.find().lean()

//     if (!products?.length) {
//         return res.status(400).json({ message: 'No users found' })
//     }

//     res.json({products: products})
// })

// // @desc AddNewProduct product
// // @route POST /products
// // @access Private
// const newProduct = asyncHandler(async (req, res) => {
//     const { name, category, price, description, userid } = req.body;

//     if (!name || !type || !price || !description || !userid) {
//         return res.status(400).json({ message: "All fields are required" });
//     }

//     const user = await User.findById({userid}).exec();

//     if (session.userId === user._id) {
//         const product = await Product.create({name, type, price, description, userid});
//         res.status(201).json({
//             message: `New product created successfully`,
//             product:product
//         });

//     } else {
//         res.status(400).json({ message: "Invalid user" });
//     }
// });

// // @desc productById product
// // @route GET /products
// // @access Private
// const productById = asyncHandler(async (req, res) => {

//     const id = req.param.id;

//     if (!id) {
//         return res.status(400).json({ message: "Product's id required" });
//     }

//     const product = await Product.findById({id}).exec();

//     if (product) {
//         res.status(201).json({
//             message: `product fetch successfully`,
//             product:product
//         });
//     } else {
//         res.status(400).json({ message: "Invalid productid" });
//     }
// });

// // @desc UpdateProduct products
// // @route PUT /products
// // @access Private
// const editProduct = asyncHandler(async (req, res) => {
//     const { id, name, type, price, description, userid } = req.body;
// //    const {data} = req.body;

//     const product = await Product.findById({id}).exec();

//     if(!product){
//         return res.status(400).json({ message: "Invilad product" });
//     }

//     const userId = await User.findById({userid}).exec();

//     if(!userId){
//         return res.status(400).json({ message: "Invalid user" });
//     }

//     if (!name || !type || !price || !description) {
//         return res.status(400).json({ message: "All fields are required" });
//     }

//     if (!product && !userId) {
//         res.status(400).json({ message: "Invalid user or product" });
//     }

//     const updatedProduct = await Product.findByIdAndUpdate(
//         {product},
//         {name, type, price, description, userId},
//         {new:true}
//     )

//     if(!updatedProduct){
//         res.status(400).json({ message: "some error occured product" });
//     }

//     res.status(201).json({message: `product update successfully`,product:updatedProduct});
// });

// // @desc deleteProduct product
// // @route DELETE /products
// // @access Private
// const deleteProduct = asyncHandler(async (req, res) => {
//     const { id } = req.param.id;

//     if (!id) {
//         return res.status(400).json({ message: "Product's id required" });
//     }

//     const product = await Product.findById({id}).exec();

//     if(!product){
//         res.status(400).json({ message: "Invalid productid" });
//     }

//     const deleteProduct = await Product.findByIdAndDelete({id});

//     if (deleteProduct) {
//         res.status(201).json({
//             message: `product delete successfully`,
//             product:deleteProduct
//         });
//     } else {
//         res.status(400).json({ message: "Invalid productid" });
//     }
// });

// module.exports = {
//     allProducts,
//     newProduct,
//     productById,
//     editProduct,
//     deleteProduct
// };
