    const express = require("express");
    const router = express.Router();
    const User = require("../models/User");
    const { body, validationResult } = require("express-validator");
    const bcrypt = require("bcryptjs");
    const jwt = require("jsonwebtoken");
    var fetchuser = require("../middleware/fetchuser"); // ✅ corrected path
    
    const JWT_SECRET = "MynameisZohaMalikIamhappy"; // ✅ ek hi secret rakho
    
    // ---------------------------
    // Router 1 - Create User
    // ---------------------------
    router.post(
    "/createUser",
    [
        body("name", "Enter a valid name").isLength({ min: 3 }),
        body("email", "Enter a valid email").isEmail(),
        body("password", "Password must be at least 5 characters").isLength({
        min: 5,
        }),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
        // return res.status(400).json({success: false, errors: errors.array() });
        return res.status(400).json({success: false, errors: errors.array() });
        }
        
        try {
        // Check if user already exists
        let user = await User.findOne({ email: req.body.email });
        if (user) {
            return res
            .status(400)
            .json({ error: "Sorry, a user with this email already exists" });
        }
        
        const salt = await bcrypt.genSalt(10);
        const secPass = await bcrypt.hash(req.body.password, salt);
        
        // Create a new user
        user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: secPass,
        });
        
        const data = {
            user: {
            id: user.id,
            },
        };
        
        const authToken = jwt.sign(data, JWT_SECRET); // ✅ same secret
        // success: true,
        // res.json({ authToken });
        res.json({success: true, authToken });
        } catch (error) {
        console.error(error.message);
        // res.status(500).send("Some error occurred");
        res.status(500).json({ success: false, error: "Some error occurred" });
        }
    }
    );
    
    // ---------------------------
    // Router 2 - Login
    // ---------------------------
    router.post(
    "/login",
    [
        body("email", "Enter a valid email").isEmail(),
        body("password", "Password cannot be blank").exists(),
    ],
    async (req, res) => {
        let success = false;
        const errors = validationResult(req);
        
        if (!errors.isEmpty()) {
        // return res.status(400).json({ errors: errors.array() });
        return res.status(400).json({ success, errors: errors.array() });
    }
        
        const { email, password } = req.body;
        
        try {
        let user = await User.findOne({ email: email });
        if (!user) {
            success = false;
            return res
            .status(400)
            .json({ error: "Please try to login with correct credentials" });
        }
        
        const passwordCompare = await bcrypt.compare(password, user.password);
        if (!passwordCompare) {
            success = false;
            return res.status(400).json({success, error: "Please try to login with correct credentials" });
            
        }

        
        const payload = {
            user: {
            id: user.id,
            },
        };
        
        const authToken = jwt.sign(payload, JWT_SECRET); // ✅ same secret
        success = true;
        res.json({success, authToken });
        // res.json({ authToken });


        } catch (error) {
        console.error(error.message);
        // res.status(500).send("Internal Server Error");
        res.status(500).json({ success, error: "Internal Server Error" });
        }
    }
    );
    
    // ---------------------------
    // Router 3 - Get User Details
    // ---------------------------
    router.post("/getuser", fetchuser, async (req, res) => {
    try {
        const userId = req.user.id; // ✅ corrected (req.user not res.user)
        const user = await User.findById(userId).select("-password");
        res.json({success:true, user}); // ✅ send user in response
        // res.send(user); // ✅ send user in response
    } catch (error) {
        console.error(error.message);
            res.status(500).json({ success: false, error: "Internal Server Error" });
        // res.status(500).send("Internal Server Error");
    }
    });
    
    module.exports = router;
