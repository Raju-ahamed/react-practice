import React from 'react';
import Post from './post/Post';
import { useLoaderData } from 'react-router';

const Posts = () => {
    const posts = useLoaderData();
    return (
        posts.map(post => <div style={{border:"2px,solid,red"}} key={post.id}>
            <Post
            post={post}
            ></Post>
        </div>)
    );
};

export default Posts;