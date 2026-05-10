const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

//retrieve email,password and name from the user ..check if usser exist
const registerUser = async (req, res) => {
    try {
        let { name, email, password } = req.body;

        let existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "user already exists"
            })
        };

        //hashPassword
        let hashedPassword = await bcrypt.hash(password, 10);

        //create user
        let user = await User.create({
            name,
            email,
            password: hashedPassword
        })

        if (user) {
            res.status(201).json({
                message: "user created successfully",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                }
            })
        };

    } catch (error) {
        console.log("error in register user : ", error.message);
        return res.status(500).json({ error: error.message });
    }

}

//find user using email , compare hashed passwords ,check jwt 
const loginUser = async (req, res) => {
    try {
        
    let { email, password } = req.body;
    let existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({
            message: "user not found"
        })
    }

    let matchPassword = await bcrypt.compare(password, existingUser.password);
    if (!matchPassword) {
      return res.status(400).json({ message: "wrong password" })
    }

    let token = jwt.sign(
        {
            id: existingUser._id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );

    res.json({
        token,
        user : {
            id : existingUser._id,
            name : existingUser.name,
            email : existingUser.email
        }
    });

    } catch (error) {
        console.log("error in login user : ",error.message);
        res.status(500).json({
            message : error.message
        })
    }
}

module.exports = { registerUser,loginUser,};