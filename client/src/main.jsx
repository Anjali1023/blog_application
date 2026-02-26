import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import RootLayout from './components/RootLayout.jsx'
import Home from './components/common/Home.jsx'
import Signin from './components/common/Signin.jsx'
import Signup from './components/common/Signup.jsx'
import AuthorProfile from './components/author/AuthorProfile.jsx'
import UserProfile from './components/user/UserProfile.jsx'
import Articles from './components/common/Articles.jsx'
import Articlesbyid from './components/common/Articlesbyid.jsx'
import PostArticle from './components/author/PostArticle.jsx'
import UserAuthor from './context/userAuthor.jsx'
import AdminProfile from './components/admin/AdminProfile.jsx'
import UserProfiles from './components/common/UserProfiles.jsx'
import AuthorProfiles from './components/common/AuthorProfiles.jsx'
import Articlebycategory from './components/common/Articlebycategory.jsx'

const browserRouter=createBrowserRouter([
  {
    path:'/',
    element:<RootLayout/>,
    children:[
      {
        path:"",
        element:<Home/>
      },
      {
        path:"signin",
        element:<Signin/>
      },
      {
        path:"signup",
        element:<Signup/>
      },
      {
        path:"user-Profile/:email",
        element:<UserProfile/>,
        children:[
          {
            path:"articles",
            element:<Articles/>
          },
          {
            path:":articleId",
            element:<Articlesbyid/>
          },
          {
            path:"categoryId",
            element:<Articlebycategory/>
          },
          {
            path:"",
            element:< Navigate to="articles"/>
          }
        ]
      },
      {
        path:"admin-Profile/:email",
        element:<AdminProfile/>,
        children:[
          {
            path:"articles",
            element:<Articles/>
          },
          {
            path:"userprofiles",
            element:<UserProfiles/>
          },
          {
            path:"authorprofiles",
            element:<AuthorProfiles/>
          },
          {
            path:":articleId",
            element:<Articlesbyid/>
          },
          {
            path:"categoryId",
            element:<Articlebycategory/>
          },
          {
            path:"",
            element:< Navigate to="articles"/>
          }
        ]
      },
      {
        path:"author-Profile/:email",
        element:<AuthorProfile/>,
        children:[
          {
            path:"articles",
            element:<Articles/>
          },
          {
            path:":articleId",
            element:<Articlesbyid/>
          },
          { path: "categoryId", element: <Articlebycategory /> },
          {
            path:"",
            element:< Navigate to="articles"/>
          },
          {
            path:"post-article",
            element:<PostArticle/>
          }
        ]
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(

  <StrictMode>
    <UserAuthor>
        <RouterProvider router={browserRouter} />
    </UserAuthor>
  </StrictMode>,
)
