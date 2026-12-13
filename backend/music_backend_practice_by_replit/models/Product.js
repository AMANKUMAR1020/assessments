const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            enum: ["A", "B", "C", "E"],
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        userRating: [
            {
                type: Map,
                of: Number,
            },
        ],
        userid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("Product", productSchema);

// const userSchema = new Schema({
//   // `socialMediaHandles` is a map whose values are strings. A map's
//   // keys are always strings. You specify the type of values using `of`.
//   socialMediaHandles: {
//     type: Map,
//     of: String
//   }
// });

// const User = mongoose.model('User', userSchema);
// // Map { 'github' => 'vkarpov15', 'twitter' => '@code_barbarian' }
// console.log(new User({
//   socialMediaHandles: {
//     github: 'vkarpov15',
//     twitter: '@code_barbarian'
//   }
// }).socialMediaHandles);

// const user = new User({
//   socialMediaHandles: {}
// });

// // Good
// user.socialMediaHandles.set('github', 'vkarpov15');
// // Works too
// user.set('socialMediaHandles.twitter', '@code_barbarian');
// // Bad, the `myspace` property will **not** get saved
// user.socialMediaHandles.myspace = 'fail';

// // 'vkarpov15'
// console.log(user.socialMediaHandles.get('github'));
// // '@code_barbarian'
// console.log(user.get('socialMediaHandles.twitter'));
// // undefined
// user.socialMediaHandles.github;

// // Will only save the 'github' and 'twitter' properties
// user.save();

// const mongoose = require("mongoose");

// const Product = new mongoose.Schema(
//     {
//         name: {
//             type: String,
//             require: true,
//         },
//         category: {
//             type: enum:["A","B","C","E"],
//             require: true,
//         },
//         price: {
//             type: Number,
//             require: true,
//         },
//         description: {
//             type: String,
//             required: true,
//         },
//         totalRating: {
//             type: Float,
//             required: true,
//         },
//         userRating: type:Array[{
//             type: Float,
//             required: true,
//             type: mongoose.Schema.Types.ObjectId,
//             ref: "User"
//         }],
//         userid:{
//             type: mongoose.Schema.Types.ObjectId,
//             ref: "User",
//         },
//     },
//     {
//         timestamps: true,
//     },
// );

// module.exports = mongoose.model("Product", Product);

// const mongoose = require("mongoose");

// const productSchema = new mongoose.Schema(
//     {
//         name: {
//             type: String,
//             required: true,
//         },
//         category: {
//             type: String,
//             enum: ["A", "B", "C", "E"],
//             required: true,
//         },
//         price: {
//             type: Number,
//             required: true,
//         },
//         description: {
//             type: String,
//             required: true,
//         },
//         totalRating: {
//             type: Number,
//             required: true,
//         },
//         userRating: [
//             {
//                 type: Number,
//                 type: mongoose.Schema.Types.ObjectId,
//                 ref: "User",
//             },
//         ],
//         userid: {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: "User",
//         },
//     },
//     {
//         timestamps: true,
//     },
// );

// module.exports = mongoose.model("Product", productSchema);

// // const mongoose = require("mongoose");

// // const Product = new mongoose.Schema(
// //     {
// //         name: {
// //             type: String,
// //             require: true,
// //         },
// //         category: {
// //             type: enum:["A","B","C","E"],
// //             require: true,
// //         },
// //         price: {
// //             type: Number,
// //             require: true,
// //         },
// //         description: {
// //             type: String,
// //             required: true,
// //         },
// //         totalRating: {
// //             type: Float,
// //             required: true,
// //         },
// //         userRating: type:Array[{
// //             type: Float,
// //             required: true,
// //             type: mongoose.Schema.Types.ObjectId,
// //             ref: "User"
// //         }],
// //         userid:{
// //             type: mongoose.Schema.Types.ObjectId,
// //             ref: "User",
// //         },
// //     },
// //     {
// //         timestamps: true,
// //     },
// // );

// // module.exports = mongoose.model("Product", Product);
