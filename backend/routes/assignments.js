const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

router.post('/', async (req, res) => {
    try {
        const { assetName, assignedTo, quantity, base } = req.body;

        const newAssignment = new Assignment({
            assetName,
            assignedTo,
            quantity,
            base
        });

        await newAssignment.save();

        res.json({
            message: "Assignment saved",
            data: newAssignment
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;