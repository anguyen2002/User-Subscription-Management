const express = require('express');
const router = express.Router();
const { subscriptions, users } = require('../data/mock.data');

/**
 * GET all subscriptions with user info
 */
router.get('/', (req, res) => {
  const result = subscriptions.map(sub => {
    const user = users.find(u => u.id === sub.userId);
    return {
      ...sub,
      userName: user?.name,
      userRole: user?.role
    };
  });

  res.json(result);
});

/**
 * PATCH suspend / activate subscription
 */
router.patch('/:id/status', (req, res) => {
  const sub = subscriptions.find(s => s.id === +req.params.id);

  if (!sub) {
    return res.status(404).json({ message: 'Subscription not found' });
  }

  sub.status = sub.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
  res.json(sub);
});

module.exports = router;
