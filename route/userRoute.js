const express = require('express');
const {
  registerUser,
  loginUser,
  getUser,
  updateUser,
  deleteUser,
  logoutUser,
} = require('../controller/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/get-user', protect, getUser);
router.put('/update-user', protect, updateUser);
router.delete('/delete-user', protect, deleteUser);
router.post('/logout', protect, logoutUser);

module.exports = router;