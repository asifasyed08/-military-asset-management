const express = require('express');
const router = express.Router();
const Transfer = require('../models/Transfer');

router.post('/', async (req, res) => {
    try {
        const { assetName, quantity, fromBase, toBase } = req.body;

        const newTransfer = new Transfer({
            assetName,
            quantity,
            fromBase,
            toBase
        });

        await newTransfer.save();

        res.json({
            message: "Transfer saved",
            data: newTransfer
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;