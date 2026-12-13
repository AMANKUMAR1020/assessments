const User = require("../models/User");
const Product = require("../models/Product");
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const Transaction = require("../models/Transaction");

// @desc GetAll transactions
// @route GET /
// @access Public
const getTransactions = asyncHandler(async (req, res) => {
    const transactions = await Transaction.find().lean();

    if (!transactions?.length) {
        return res.status(400).json({ message: "No transactions found" });
    }

    res.json({ transactions: transactions });
});

// @desc Get transaction by ID
// @route GET /:id
// @access Public
const getTransactionById = asyncHandler(async (req, res) => {
    const id = req.params.id;

    if (!id) {
        return res.status(400).json({ message: "Invalid transaction ID" });
    }

    const transaction = await Transaction.findById({id}).exec();

    if (!transaction) {
        return res.status(400).json({ message: "Transaction not found" });
    }

    res.status(200).json({
        message: `Transaction fetched successfully`,
        transaction: transaction,
    });
});

// @desc Create a new transaction
// @route POST /transaction
// @access Public
const createTransaction = asyncHandler(async (req, res) => {
    const { productIds, userId, isSuccessful, paymentId } = req.body;

    const products = [];

    for (const productId of productIds) {
        let product = await Product.findById(productId);

        if (!product) {
            return res.status(400).json({ message: "Invalid product" });
        }

        products.push(product);
    }

    const user = await User.findById(userId).exec();

    if (!user) {
        return res.status(400).json({ message: "Invalid user" });
    }

//    if (!isSuccessful || !paymentId) {
    if (!paymentId) {
        return res
            .status(400)
            .json({ message: "isSuccessful or paymentId missing" });
    }

    const newTransaction = await Transaction.create({
        productIds,
        userId,
        isSuccessful,
        paymentId,
    });

    if (!newTransaction) {
        return res.status(400).json({
            message: "Some error occurred, transaction not processed",
        });
    }

    res.status(201).json({
        message: `New transaction created successfully`,
        newTransaction: newTransaction,
    });
});

module.exports = {
    getTransactions,
    getTransactionById,
    createTransaction,
};

// const User = require("../models/User");
// const Product = require("../models/Product");
// const asyncHandler = require("express-async-handler");
// const bcrypt = require("bcrypt");
// const Transaction = require("../models/Transaction");

// // @desc GetAll transactions
// // @route GET /
// // @access Public
// const transactions = asyncHandler(async (req, res) => {
//     const Transactions = await Transaction.find().lean();

//     if (!Transactions?.length) {
//         return res.status(400).json({ message: "No users found" });
//     }

//     res.json({ Transactions: Transactions });
// });

// // @desc AddNewProduct product
// // @route GET /:id
// // @access Public
// const transactionById = asyncHandler(async (req, res) => {
//     const id = req.param.id;

//     if (!id) {
//         return res.status(400).json({ message: "Invalid trasaction's id " });
//     }

//     const transaction = await Transaction.findById({ id }).exec();

//     if (!transaction) {
//         return res.status(400).json({ message: "Transaction not found" });
//     }

//     res.status(201).json({
//         message: `transaction fetch successfully`,
//         transaction: transaction,
//     });
// });

// // @desc CreateTransaction
// // @route POST /trasaction
// // @access Public

// const createTransaction = asyncHandler(async (req, res) => {
//     const { productids, userid, isSuccesful, paymentId } = req.body;

//     const products = [];

//     productids.map(async (product) => {
//         let p = await Product.findById({ id: product.id });

//         if (!p) {
//             return res.status(400).json({ message: "Invalid product" });
//         }

//         products.push(p);
//     });

//     const userId = await User.findById({ userid }).exec();

//     if (!userId) {
//         return res.status(400).json({ message: "Invalid user" });
//     }

//     if (!isSuccesful || !paymentId) {
//         return res
//             .status(400)
//             .json({ message: "isSuccesful or paymentId missing" });
//     }

//     const newtransaction = await Transaction.create({
//         productids,
//         userid,
//         isSuccesful,
//         paymentId,
//     });

//     if (!newtransaction) {
//         res.status(400).json({
//             message: "some error occured product , transaction not procced",
//         });
//     }

//     res.status(201).json({
//         message: `newtransaction created successfully`,
//         newtransaction: newtransaction,
//     });
// });

// module.exports = {
//     transactions,
//     transactionById,
//     createTransaction,
// };
