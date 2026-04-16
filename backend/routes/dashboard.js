const express = require('express');
const router = express.Router();
const Purchase = require('../models/Purchase');
const Transfer = require('../models/Transfer');

router.get('/', async (req, res) => {
    const purchases = await Purchase.countDocuments();
    const transfers = await Transfer.countDocuments();

    res.json({
        totalPurchases: purchases,
        totalTransfers: transfers
    });
});

module.exports = router;