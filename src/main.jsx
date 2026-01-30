import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Player from './component/player/Player.jsx'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'
import Home from './component/Home/Home.jsx'
import Root from './component/Root/Root.jsx'
import Student from './component/student/Student.jsx'
import User from './component/user/User.jsx'
import { Suspense } from 'react'
import Users2 from './component/users2data/Users2.jsx'
import UserDetails from './component/userDetils/UserDetails.jsx'
import Post from './component/posts/post/Post.jsx'
import Posts from './component/posts/Posts.jsx'
import Postdetils from './component/posts/post/Postdetils.jsx'

const promiseUsers = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'player', Component: Player },
      { path: 'student', Component: Student },
      {
        path: 'user',
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: User
      },
      {
        path: 'users2',
        element: <Suspense>
          <Users2
            promiseUsers={promiseUsers}
          >
          </Users2>
        </Suspense>
      },
      {
        path: 'users2/:userId',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails
      },
      {
        path: 'posts',
        loader: () => fetch(`https://jsonplaceholder.typicode.com/posts`),
        Component: Posts
      },
      {
        path:'posts/:postId',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component:Postdetils
      }
    ]

  }
])
createRoot(document.getElementById('root')).render(
  <RouterProvider
    router={router}
  ></RouterProvider>

)
