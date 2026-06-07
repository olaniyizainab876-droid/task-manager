const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getNotifications,
  markAsRead,
  deleteNotification,
  deleteAllNotifications,
} = require('../controller/notification');

const router = express.Router();

router.get('/get-notifications', protect, getNotifications);
router.put('/mark-as-read/:id', protect, markAsRead);
router.delete('/delete-notification/:id', protect, deleteNotification);
router.delete('/delete-all-notifications', protect, deleteAllNotifications);

module.exports = router;