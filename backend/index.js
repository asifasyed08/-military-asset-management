const purchaseRoutes = require('./routes/purchases');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const transferRoutes = require('./routes/transfers');
const app = express();
const dashboardRoutes = require('./routes/dashboard');
const assignmentRoutes = require('./routes/assignments');

app.use(cors());
app.use(express.json());
app.use('/api/purchases', purchaseRoutes);
app.use('/api/transfers', transferRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/assignments', assignmentRoutes);

// MongoDB connection
mongoose.connect('mongodb+srv://asifasyed747_db_user:3PL1XQlsnA1E7h7S@cluster0.xaaqusm.mongodb.net/?appName=Cluster0/militaryDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get('/', (req, res) => {
    res.send('API is running');
});

app.listen(5000, () => {
    console.log('Server running on port 5000');
});