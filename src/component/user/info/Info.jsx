import React, { use } from 'react';

const Info = ({ promiseFetch }) => {
    const {name,username}=use(promiseFetch)
    return (
        <div>
        <h2>{name}</h2>
        <p>{username}</p>
        </div>
    );
};

export default Info;