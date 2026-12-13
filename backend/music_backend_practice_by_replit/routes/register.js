// const express = require('express');
// const router = express.Router();
// const registerController = require('../controllers/registerController');

// router.post('/', registerController.handleNewUser);

// module.exports = router;




const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');
const asyncHandler = require('express-async-handler');

const createNewUser = asyncHandler(async (req, res) => {
  const { username, password, email, photo } = req.body;

  if (!username || !password || !email) {
    return res.status(400).json({ message: 'username, password, email fields are required' });
  }

  const duplicate = await User.findOne({ username }).lean().exec();

  if (duplicate) {
    return res.status(409).json({ message: 'Duplicate username' });
  }

  const hashedPwd = await bcrypt.hash(password, 10);

  const user = await User.create({ username, password: hashedPwd, email, photo });

  if (user) {
    return res.status(201).json({ message: `New user ${username} created` });
  } else {
    return res.status(400).json({ message: 'Invalid user data received' });
  }
});

router.post('/', createNewUser);

module.exports = router;
