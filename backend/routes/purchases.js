const express = require('express');
const router = express.Router();
const Purchase = require('../models/Purchase');

router.post('/', async (req, res) => {
    try {
        const { assetName, quantity, base } = req.body;

        const newPurchase = new Purchase({
            assetName,
            quantity,
            base
        });

        await newPurchase.save();

        res.json({
            message: "Purchase saved to database",
            data: newPurchase
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;