import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Purchases.css';

function Dashboard() {
    const [data, setData] = useState({});

    useEffect(() => {
        axios.get('https://military-backend.onrender.com/api/dashboard')
            .then(res => setData(res.data));
    }, []);

    return (
        <div className="container">
            <h2>Dashboard</h2>
            <p>Total Purchases: {data.totalPurchases}</p>
            <p>Total Transfers: {data.totalTransfers}</p>
        </div>
    );
}

export default Dashboard;