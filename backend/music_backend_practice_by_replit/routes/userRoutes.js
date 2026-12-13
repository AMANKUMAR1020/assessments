const express = require("express");
const router = express.Router();
const usersController = require("../controllers/usersController");

router.route("/login").post(usersController.login);
router.route("/register").post(usersController.register);
router.route("/editProfile").put(usersController.updateProfile);
router.route("/rating").post(usersController.ratingProduct);
router.route("/logout").get(usersController.logout);

module.exports = router;

// // const express = require('express')
// // const router = express.Router()
// // const usersController = require('../controllers/usersController')
// // const verifyJWT = require('../middleware/verifyJWT')

// // router.route('/')
// //     .post(usersController.createNewUser)

// // router.use(verifyJWT)

// // router.route('/')
// //     .get(usersController.getAllUsers)
// // //    .post(usersController.createNewUser)
// //     .patch(usersController.updateUser)
// //     .put(usersController.updateUser)
// //     .delete(usersController.deleteUser)

// // module.exports = router

// const express = require('express')
// const router = express.Router()
// const usersController = require('../controllers/usersController')
// //const verifyJWT = require('../middleware/verifyJWT')

// // router.route('/')
// //     .post(usersController.createNewUser)

// //router.use(verifyJWT)

// router.route('/')
//     .get(usersController.getAllUsers)
//     .patch(usersController.updateUser)
//     .put(usersController.updateUser)
//     .delete(usersController.deleteUser)

// module.exports = router
