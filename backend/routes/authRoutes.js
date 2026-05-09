// ..connect routes to register and login routes
const express = require('express');
const {loginUser,registerUser} = require('../controllers/authController');

const router = express.Router();

router.use("/register",registerUser);
router.use("/login",loginUser);

module.exports = router