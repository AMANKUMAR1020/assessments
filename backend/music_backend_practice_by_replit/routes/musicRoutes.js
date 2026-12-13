// const express = require('express')
// const router = express.Router()
// const musicController = require('../controllers/musicController')
// const verifyJWT = require('../middleware/verifyJWT')


// router.route('/')
//     .get(musicController.getAllMusic)
    
// router.use(verifyJWT)

// router.route('/')
// //    .get(musicController.getAllMusic)
//     .post(musicController.createNewMusic)
// //  .patch(musicController.updateMusic)
//     .delete(musicController.deleteMusic)

// module.exports = router







const express = require('express')
const router = express.Router()
const musicController = require('../controllers/musicController')
//const verifyJWT = require('../middleware/verifyJWT')


// router.route('/')
//     .get(musicController.getAllMusic)
    
//router.use(verifyJWT)

router.route('/')
    .get(musicController.getAllMusic)
    .post(musicController.createNewMusic)
//    .patch(musicController.updateMusic)
    .delete(musicController.deleteMusic)

module.exports = router