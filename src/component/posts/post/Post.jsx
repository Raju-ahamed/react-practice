import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({post}) => {
    const {id,title,body}=post;
    const navigate = useNavigate();
    const handleNavigate=()=>{
        navigate(`/posts/${id}`)
    }
    return (
        <div>
            <h2>{title}</h2>
            <h2>{body}</h2>
            <Link to={`/posts/${id}`}><button>show details</button></Link>
            <button onClick={handleNavigate}>Details of {id}</button>
        </div>
    );
};

export default Post;