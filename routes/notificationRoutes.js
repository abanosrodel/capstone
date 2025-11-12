// routes/notifications.js (updated)

const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');

// Middleware to check Bearer token
const authenticate = (req, res, next) => {
  // Your existing authentication logic
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = decoded; // contains { id, email, role, ... }
    next();
  });
};

// GET /api/notifications (get all for logged-in user)
router.get('/notifications', authenticate, (req, res) => {
  const sql = `
    SELECT id, message, is_read, created_at
    FROM notifications
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;
  db.query(sql, [req.user.id], (err, results) => {
    if (err) {
      console.error('Error fetching notifications:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// PUT /api/notifications/:id/read (mark single notification as read)
router.put('/notifications/:id/read', authenticate, (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  
  const sql = `
    UPDATE notifications 
    SET is_read = 1 
    WHERE id = ? AND user_id = ?
  `;
  
  db.query(sql, [id, userId], (err, result) => {
    if (err) {
      console.error('Error marking notification as read:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Notification not found' });
    }
    
    res.json({ message: 'Notification marked as read' });
  });
});

// PUT /api/notifications/read-all (mark all notifications as read)
router.put('/notifications/read-all', authenticate, (req, res) => {
  const userId = req.user.id;
  
  const sql = `
    UPDATE notifications 
    SET is_read = 1 
    WHERE user_id = ? AND is_read = 0
  `;
  
  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error('Error marking all notifications as read:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    res.json({ 
      message: 'All notifications marked as read',
      updatedCount: result.affectedRows
    });
  });
});

// POST /api/order/:orderId/status (example route for triggering a notification)
router.post('/order/:orderId/status', authenticate, (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;
  const userId = req.user.id; // Or the user who owns the order

  // 1. Update order status in the database
  // 2. Create the notification message
  const notificationMessage = `Your order #${orderId} status has been updated to '${status}'.`;
  const sql = `INSERT INTO notifications (user_id, message) VALUES (?, ?)`;
  
  db.query(sql, [userId, notificationMessage], (err, result) => {
    if (err) {
      console.error('Error saving notification:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    // 3. Get the newly created notification object
    const newNotification = {
      id: result.insertId,
      message: notificationMessage,
      is_read: 0,
      created_at: new Date().toISOString(),
    };
    
    // 4. Send the real-time notification via Socket.IO
    // The server.js file now exposes `io` on the request object
    // This is the key part for real-time functionality
    req.io.to(`user_${userId}`).emit('newNotification', newNotification);
    
    res.status(200).json({ message: 'Order updated and notification sent' });
  });
});

module.exports = router;