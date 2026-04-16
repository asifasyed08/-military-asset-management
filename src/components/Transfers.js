import React, { useState } from 'react';
import axios from 'axios';
import './Purchases.css';

function Transfers() {
    const [assetName, setAssetName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [fromBase, setFromBase] = useState('');
    const [toBase, setToBase] = useState('');

    const handleSubmit = async () => {
        const res = await axios.post('https://military-backend-asifa.onrender.com/api/transfers', {
            assetName,
            quantity,
            fromBase,
            toBase
        });

        alert(res.data.message);
    };

    return (
        <div className="container">
            <h2>Transfer Asset</h2>
            <input placeholder="Asset" onChange={e => setAssetName(e.target.value)} />
            <input placeholder="Quantity" onChange={e => setQuantity(e.target.value)} />
            <input placeholder="From Base" onChange={e => setFromBase(e.target.value)} />
            <input placeholder="To Base" onChange={e => setToBase(e.target.value)} />
            <button onClick={handleSubmit}>Transfer</button>
        </div>
    );
}

export default Transfers;