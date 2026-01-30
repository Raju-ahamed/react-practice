import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const Postdetils = () => {
    const detail = useLoaderData();
    const nabigate = useNavigate();
    return (
        <div>
            <h3>{detail.title}</h3>
            <h3>{detail.body}</h3>
            <button onClick={()=>nabigate(-1)}>Go Back</button>
        </div>
    );
};

export default Postdetils;