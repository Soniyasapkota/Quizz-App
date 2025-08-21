const User = require("../model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Profile = require("../model/ProfileModel");

async function createUserController(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All Fields are required" });
  }

  try {
    const checkUser = await User.findOne({ email });
    if (checkUser) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    const encryptPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: encryptPassword });
    await user.save();

    // Create a default profile
    const profile = new Profile({ user: user._id });
    await profile.save();

    res.status(201).json({ message: "User Created", user });
  } catch (error) {
    console.error("Create user error:", error);
    res.status(500).json({ message: "Server error" });
  }
}

async function loginHandleController(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All Fields are required" });
  }

  try {
    const checkUser = await User.findOne({ email }).select("+password");
    if (!checkUser) {
      return res.status(400).json({ message: "User with this email does not exist" });
    }

    const comparePassword = await bcrypt.compare(password, checkUser.password);
    if (comparePassword) {
      const token = jwt.sign(
        { id: checkUser._id, role: checkUser.role },
        process.env.AUTH_SECRET_KEY,
        { expiresIn: "1h" }
      );

      res.status(200).json({ message: "Login Successful", accessToken: token });
    } else {
      return res.status(400).json({ message: "Invalid Credentials" });
    }
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
}

async function getUserListController(req, res) {
  try {
    const userList = await User.find();
    res.status(200).json({ message: "User List", users: userList });
  } catch (error) {
    console.error("Get user list error:", error);
    res.status(500).json({ message: "Server error" });
  }
}

async function getProfileController(req, res) {
  try {
    const userId = req.user.id; // This comes from the auth middleware
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching profile",
      error: error.message
    });
  }
}

async function updateProfileController(req, res) {
  try {
    const userId = req.user.id;
    const { name, currentPassword, newPassword } = req.body;

    const user = await User.findById(userId).select('+password');
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Update name if provided
    if (name) {
      user.name = name;
    }

    // Update password if provided
    if (currentPassword && newPassword) {
      // Verify current password
      const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
      if (!isPasswordValid) {
        return res.status(400).json({
          message: "Current password is incorrect"
        });
      }

      // Hash and set new password
      user.password = await bcrypt.hash(newPassword, 10);
    }

    await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating profile",
      error: error.message
    });
  }
}

module.exports = {
  createUserController,
  loginHandleController,
  getUserListController,
  getProfileController,
  updateProfileController,
};