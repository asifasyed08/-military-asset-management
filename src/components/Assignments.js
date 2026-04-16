import React, { useState } from 'react';
import axios from 'axios';
import './Purchases.css';

function Assignments() {
    const [assetName, setAssetName] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [quantity, setQuantity] = useState('');
    const [base, setBase] = useState('');

    const handleSubmit = async () => {
        const res = await axios.post('https://military-backend-asifa.onrender.com/api/assignments', {
            assetName,
            assignedTo,
            quantity,
            base
        });

        alert(res.data.message);
    };

    return (
        <div className="container">
            <h2>Assign Asset</h2>
            <input placeholder="Asset" onChange={e => setAssetName(e.target.value)} />
            <input placeholder="Assigned To" onChange={e => setAssignedTo(e.target.value)} />
            <input placeholder="Quantity" onChange={e => setQuantity(e.target.value)} />
            <input placeholder="Base" onChange={e => setBase(e.target.value)} />
            <button onClick={handleSubmit}>Assign</button>
        </div>
    );
}

export default Assignments;