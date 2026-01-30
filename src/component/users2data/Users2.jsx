import React, { use } from 'react';
import UserData from '../user/UserData';
import './user2.css'

const Users2 = ({ promiseUsers }) => {
    const users2 = use(promiseUsers);

    return (
        users2.map(user => <div key={user.id} className='user2'>
            <UserData
                
                user={user}>


            </UserData>
        </div>)
    );
};

export default Users2;