const User = require("../models/User");
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const Product = require("../models/Product");

// @desc Create new user
// @route POST /users
// @access Public
const register = asyncHandler(async (req, res) => {
    const { name, username, password, email, mobileno } = req.body;

    if (!name || !username || !password || !email || !mobileno) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const duplicate_username = await User.findOne({ username }).lean().exec();
    const duplicate_email = await User.findOne({ email }).lean().exec();

    if (duplicate_username || duplicate_email) {
        return res.status(409).json({ message: "Duplicate username or email" });
    }

    const hashedPwd = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        username,
        password: hashedPwd,
        email,
        mobileno,
    });

    if (user) {
        req.session.userId = user._id; // Corrected 'session' to 'req.session'
        res.status(201).json({
            message: `New user ${username} created and its session id ${req.session.userId}`,
            newUser: user,
        });
    } else {
        res.status(400).json({ message: "Invalid user data received" });
    }
});

// @desc Login user
// @route POST /users
// @access Public
const login = asyncHandler(async (req, res) => {
    const { username, password, email } = req.body;

    if (!password || !(username || email)) {
        return res.status(400).json({ message: "All fields are required" });
    }

    let user;

    if (username) {
        user = await User.findOne({ username }).lean().exec();
    } else {
        user = await User.findOne({ email }).lean().exec();
    }

    if (!user) {
        return res.status(409).json({ message: "User not found" });
    }

    //const hashedPwd = await bcrypt.hash(password, 10); // Changed 'hash' to 'compare'

    if (!(await bcrypt.compare(password, user.password))) {
        // Changed 'hash' to 'compare'
        return res.status(409).json({ message: "Wrong password" });
    }

    if (user) {
        req.session.userId = user._id;
        res.status(201).json({
            message: "Login successful",
            user: user,
            sessionid: req.session.userId, // Corrected 'session' to 'req.session'
        });
    } else {
        res.status(400).json({ message: "Invalid user data received" });
    }
});

// @desc Update user profile
// @route PUT /users
// @access Private
const updateProfile = asyncHandler(async (req, res) => {
    const { id, name, username, password, email, mobileno } = req.body;

    const user = await User.findOne({ _id: id }).lean().exec();

    if (!user || req.session.userId !== user._id) {
        return res.status(400).json({ message: "User not found or unauthorized" });
    }

    if (!name || !username || !password || !email || !mobileno) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const hashedPwd = await bcrypt.hash(password, 10);

    const duplicate_username = await User.findOne({ username }).lean().exec();
    const duplicate_email = await User.findOne({ email }).lean().exec();

    if (duplicate_username || duplicate_email) {
        return res.status(409).json({ message: "Duplicate username or email" });
    }

    const updatedUser = await User.findByIdAndUpdate(
        id,
        { name, username, password: hashedPwd, email, mobileno },
        { new: true },
    );

    if (!updatedUser) {
        res.status(400).json({
            message: "Invalid user data received",
            updatedUser: updatedUser,
        });
    }

    res.status(201).json({
        message: `User profile updated for user with id ${id}`,
    });
});


// @desc ratingProduct product
// @route POST /rating
// @access Private
const ratingProduct = asyncHandler(async (req, res) => {

    const {id, productid, rating} = req.body;

    const user = await User.findById(id).exec();
    if (!user) {
        return res.status(400).json({ message: "Invalid user id" });
    }
    
    const product = await Product.findById(productid).exec();
    if (!product) {
        return res.status(400).json({ message: "Invalid product id" });
    }

    product.userRating.set(user._id, rating);

    product.save();
    
    if (product) {
        res.status(200).json({
            message: `user ${user._id} post rating ${rating} to ${product._id} successfully`,
            User_Review: product,
        });
    } else {
        res.status(400).json({ message: "Invalid product id" });
    }
});


// @desc Logout user
// @route GET /users/logout
// @access Private
const logout = asyncHandler(async (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            res.status(500).json({ message: "Error logging out" });
        } else {
            res.redirect("/"); // Redirect to the home page after logout
        }
    });
});

module.exports = {
    login,
    register,
    logout,
    ratingProduct,
    updateProfile,
};

// const User = require("../models/User");
// const asyncHandler = require("express-async-handler");
// const bcrypt = require("bcrypt");

// // @desc Create new user
// // @route POST /users
// // @access Public
// const register = asyncHandler(async (req, res) => {

//     const { name, username, password, email, mobileno } = req.body;    // name, username, password, email, mobileno is an object that contains the data from the request body

//     if (!name || !username || !password || !email || !mobileno) {
//         return res.status(400).json({ message: "All fields are required" });
//     }

//     const duplicate_username = await User.findOne({ username }).lean().exec(); // .exec() It is used to search for matches of a regular expression within a specified string
//     //lean()
//     const duplicate_email = await User.findOne({ username }).lean().exec();

//     if (duplicate_username || duplicate_email) {
//         return res.status(409).json({ message: "Duplicate username or email" });
//     }

//     const hashedPwd = await bcrypt.hash(password, 10);
//     const user = await User.create({name, username, password: hashedPwd, email, mobileno});

//     if (user) {
//         session.userId = user._id;
//         //req.session.userId = user._id;
//         res.status(201).json({
//             message: `New user ${username} created and its session id ${session.userId}`,
//             nweUser:user
//         });
//     } else {
//         res.status(400).json({ message: "Invalid user data received" });
//     }
// });

// // @desc Login user
// // @route POST /users
// // @access Public
// const login = asyncHandler(async (req, res) => {
//     const { username, password, email } = req.body;    //get the username or email and password from the request body

//     if (!password || !(username || email)) {
//         return res.status(400).json({ message: "All fields are required" });
//     }

//     let user;

//     if (username) {
//         user = await User.findOne({ username }).lean().exec();
//     } else {
//         user = await User.findOne({ email }).lean().exec();
//     }

//     if (!user) {
//         return res.status(409).json({ message: "user not found" });
//     }

//     const hashedPwd = await bcrypt.hash(password, 10);

//     if (user.password !== hashedPwd) {
//         return res.status(409).json({ message: "wronge password" });
//     }

//     if (user) {
//         req.session.userId = user._id;
//         //req.session.userId = user._id;

//         res.status(201).json({
//             message: "login successfully",
//             user: user,
//             sessionid: session.userId,
//         });
//     } else {
//         res.status(400).json({ message: "Invalid user data received" });
//     }
// });

// // @desc Login user
// // @route POST /users
// // @access Public
// const updateProfile = asyncHandler(async (req, res) => {

//     const { id, name, username, password, email, mobileno } = req.body;

//     const user = await User.findOne({id}).lean().exec();

//     if(!user && req.session.userid === user._id){
//         return res.status(400).json({ message: "user not found" });
//     }

//     if (!name || !username || !password || !email || !mobileno) {
//         return res.status(400).json({ message: "All fields are required" });
//     }

//     const hashedPwd = await bcrypt.hash(password, 10);

//     if (user.password !== hashedPwd) {
//         return res.status(409).json({ message: "wronge password" });
//     }

//     const duplicate_username = await User.findOne({ username }).lean().exec();
//     const duplicate_email = await User.findOne({ email }).lean().exec();

//     if (duplicate_username || duplicate_email) {
//         return res.status(409).json({ message: "Duplicate username or email" });
//     }

//     const updatedUser = await User.findByIdAndUpdate(
//         {id},
//         {name, username, password, email, mobileno},
//         {new:true}
//     )

//     if (!updatedUser) {
//         res.status(400).json({ message: "Invalid user data received", updatedUser:updatedUser });
//     }

//     res.status(201).json({message: `New user  created and its session id ${session.userId}`});

// });

// // @desc logout user
// // @route GET /users
// // @access Public
// const logout = asyncHandler(async (req, res) => {
//       req.session.destroy(err => {
//         if (err) {
//           res.status(500).send('Error logging out');
//         } else {
//           res.redirect('/'); // Redirect to the home page after logout
//         }
//       });
// });

// module.exports = {
//     register,
//     login,
//     logout,
//     updateProfile
// };

// const User = require('../models/User')
// //const Note = require('../models/Note')
// const Music = require('../models/Music')
// const asyncHandler = require('express-async-handler')
// const bcrypt = require('bcrypt')
// const jwt = require('jsonwebtoken')

// // @desc Get all users
// // @route GET /users
// // @access Private
// const getAllUsers = asyncHandler(async (req, res) => {
//     //    const users = await User.find().select('-password').lean()
//     const users = await User.find().lean()

//     if (!users?.length) {
//         return res.status(400).json({ message: 'No users found' })
//     }

//     res.json(users)
// })

// // @desc Create new user
// // @route POST /users
// // @access Private

// const createNewUser = asyncHandler(async (req, res) => {
// //    const { username, password, roles } = req.body
//     const {username, password, email, photo, musiclist} = req.body

//     if (!username || !password || !email) {
//         return res.status(400).json({ message: 'username, password, email fields are required' })
//     }
//     const duplicate = await User.findOne({ username }).lean().exec()// .exec() It is used to search for matches of a regular expression within a specified string
// //lean()

//     if (duplicate) {return res.status(409).json({ message: 'Duplicate username' })}

//     const hashedPwd = await bcrypt.hash(password, 10)
//     const user = await User.create({ username, "password": hashedPwd, email, photo, musiclist})

//     // const accessToken = jwt.sign(
//     //     {"username": foundUser.username},
//     //     process.env.ACCESS_TOKEN_SECRET,
//     //     { expiresIn: '1h' }
//     // )

//     // const refreshToken = jwt.sign(
//     //     { "username": foundUser.username },
//     //     process.env.REFRESH_TOKEN_SECRET,
//     //     { expiresIn: '7d' }
//     // )

//     // res.cookie('jwt', refreshToken, {
//     //     httpOnly: false,//true, //accessible only by web server
//     //     secure: false,//true, //https
//     //     sameSite: 'None', //cross-site cookie
//     //     maxAge: 7 * 24 * 60 * 60 * 1000 //cookie expiry: set to match rT
//     // })

//     if (user) { //created
//         res.status(201).json({ message: `New user ${username} created` })
//     } else {
//         res.status(400).json({ message: 'Invalid user data received' })
//     }
// })

// // @desc Update a user
// // @route PATCH /users
// // @access Private
// const updateUser = asyncHandler(async (req, res) => {
//     const { id,username, password, email, photo, } = req.body

//     // Confirm data
//     if (!username || !password || !email) {
//         return res.status(400).json({ message: 'username, password, email are required' })
//     }
//     // Does the user exist to update?
//     const user = await User.findById(id).exec()
//     if (!user) {
//         return res.status(400).json({ message: 'User not found' })
//     }
//     // Check for duplicate
//     const duplicate = await User.findOne({ username }).lean().exec()
//     // Allow updates to the original user
//     if (duplicate && duplicate?._id.toString() !== id) {
//         return res.status(409).json({ message: 'Duplicate username' })
//     }
//     user.username = username,
//     user.password = password,
//     user.email = email,
//     user.photo = photo;
//     if (password) {user.password = await bcrypt.hash(password, 10)}

//     const updatedUser = await user.save()
//     res.json({ message: `${updatedUser.username} updated` })
// })

// // @desc Delete a user
// // @route DELETE /users
// // @access Private
// const deleteUser = asyncHandler(async (req, res) => {
//     const { id } = req.body

//     if (!id) {
//         return res.status(400).json({ message: 'User ID Required' })
//     }

//     // Does the user still have assigned notes?
//     // const music = await Music.findOne({ username: id }).lean().exec()
//     // if (music) {
//     //     return res.status(400).json({ message: 'User has assigned notes' })
//     // }
//     // Does the user exist to delete?

//     const user = await User.findById(id).exec()
//     if (!user) {
//         return res.status(400).json({ message: 'User not found' })
//     }

//     User.updateOne(
//     { _id: user },
//     { $unset: { musiclist: 1 } }
//     ).then(() => {
//         console.log('Musiclist array deleted successfully');
//     }).catch((error) => {
//         console.error('Error deleting musiclist array:', error);
//     });

//     const result = await user.deleteOne()
//     const reply = `Username ${result.username} with ID ${result._id} deleted`
//     res.json(reply)
// })

// module.exports = {
//     getAllUsers,
//     createNewUser,
//     updateUser,
//     deleteUser
// }
