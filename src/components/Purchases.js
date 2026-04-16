import React, { useState } from 'react';
import axios from 'axios';
import './Purchases.css';

function Purchases() {
    const [assetName, setAssetName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [base, setBase] = useState('');

    const handleSubmit = async () => {
    try {
        const response = await axios.post(
            'https://military-backend-asifa.onrender.com/api/purchases',
            {
                assetName,
                quantity,
                base
            }
        );

        alert(response.data.message);

    } catch (error) {
        alert("Error: " + error.message);
    }
};

    return (
        <div>
            <div className='container'>
            <h2>Purchase Asset</h2>
            <input placeholder="Asset" onChange={e => setAssetName(e.target.value)} />
            <input placeholder="Quantity" onChange={e => setQuantity(e.target.value)} />
            <input placeholder="Base" onChange={e => setBase(e.target.value)} />
            <button onClick={handleSubmit}>Submit</button>
            </div>
        </div>
    );
}

export default Purchases;