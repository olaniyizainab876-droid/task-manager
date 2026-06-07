const asyncHandler = require('express-async-handler');
const Notification = require('../model/notification');

const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id })
    .populate('task', 'title priority status dueDate')
    .sort({ createdAt: -1 });

  res.status(200).json(notifications);
});

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);

  if (!notification) {
    res.status(404);
    throw new Error('Notification not found');
  }

  if (notification.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You are not authorized to update this notification');
  }

  notification.isRead = true;
  await notification.save();

  res.status(200).json({ message: 'Notification marked as read' });
});

const deleteNotification = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);

  if (!notification) {
    res.status(404);
    throw new Error('Notification not found');
  }

  if (notification.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You are not authorized to delete this notification');
  }

  await notification.deleteOne();
  res.status(200).json({ message: 'Notification deleted successfully' });
});

const deleteAllNotifications = asyncHandler(async (req, res) => {
  await Notification.deleteMany({ user: req.user._id });
  res.status(200).json({ message: 'All notifications deleted successfully' });
});

module.exports = { getNotifications, markAsRead, deleteNotification, deleteAllNotifications };