import React, { Suspense, use, useState } from 'react';
import { Link, Navigate, NavLink } from 'react-router';
import Info from './info/Info';

const UserData = ({ user }) => {
    const {id, name,phone,username,email}=user;
    // const navigate = useNavigation();
    const [showInfo,setShowInfo] = useState(false);
    const [visiteHome,setVisiteHome]= useState(false);
   
    const promiseFetch = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());
    if(visiteHome){
        return <Navigate to="/"></Navigate>
    }
    return (
        <div>
            <h2>{name}</h2>
            <p>{username}</p>
            <p>{phone}</p>
            <p>{email}</p>
            <Link to={`/users2/${id}`}>UserDetails</Link>
            <button onClick={() => setShowInfo(!showInfo)}>{
                showInfo ?'hide':'show'} info</button>
                {
                showInfo && <Suspense fallback={<span>loading....</span>}>
                    <Info
                        promiseFetch={promiseFetch}
                    > </Info>
                </Suspense>
                }
                <button onClick={()=>setVisiteHome(true)}>Home</button>
        </div>
    );
};

export default UserData;