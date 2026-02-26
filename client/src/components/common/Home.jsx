import React, { useEffect ,useState,useContext} from 'react';
import { useUser } from '@clerk/clerk-react';
import { ThemeContext } from '../../context/userAuthor';
import axios from 'axios';
import {useNavigate} from 'react-router-dom'

function Home() {
  const navigate=useNavigate()
  const {currentUser, setUser} = useContext(ThemeContext)
  const { isSignedIn, user,isLoaded } = useUser();
  const [error,setError]=useState('')
  useEffect(()=>{
    if(isSignedIn===true)
    {
      setUser({
        ...currentUser,
        firstName: user?.firstName,
        lastName: user?.lastName,
        email: user?.emailAddresses[0].emailAddress,
        profileImageUrl: user?.imageUrl,
        role:' '
    })
    }
  },[isLoaded]);
   
  /*useEffect(()=>{
    if(currentUser?.role==='user'&& error.length===0)
    {
      navigate(`user-Profile/${currentUser.email}`)
    }
    if(currentUser?.role==='author' && error.length===0)
    {
      navigate(`author-Profile/${currentUser.email}`)
    }
  },[currentUser,error])*/
  async function onSubmit(e) {
    setError(' ')
    //console.log(user)
    let rol=e.target.value
    //const updatedUSer={...currentUser,role:rol}
    //setUser(updatedUSer)
    currentUser.role=rol;
    let res=null
    try{
      if(rol==='author')
      {
        res=await axios.post('http://localhost:3000/author-api/author',currentUser)
        const {message,payload}=res.data
        if(message==="new user")
        {
            setUser({...currentUser,...payload});
            localStorage.setItem("currentuser",JSON.stringify(payload))
            navigate(`author-Profile/${currentUser.email}`)
        }
        else if(message==="user exists")
        {
            if(payload.isActive===true)
              {
                navigate(`author-Profile/${currentUser.email}`)
              }
              else
              {
                setError("your blocked by admin")
              }
        }
        else
        {
          setError(message)
        }
      }
      if(rol==='user')
      {
        res=await axios.post('http://localhost:3000/user-api/user',currentUser)
        const {message,payload}=res.data
        if(message==="new user")
        {
            setUser({...currentUser,...payload});
            localStorage.setItem("currentuser",JSON.stringify(payload))
            navigate(`user-Profile/${currentUser.email}`)
            
        }
        else if(message==="user exists")
        {
            
            if(payload.isActive===true)
            {
              navigate(`user-Profile/${currentUser.email}`)
            }
            else
            {
              setError("your blocked by admin")
            }
        }
        else
        {
          setError(message)
        }
      }
      if(rol==='admin')
      {
          res=await axios.post('http://localhost:3000/admin-api/admin',currentUser)
          const {message,payload}=res.data
          if(message==="new user")
          {
              setUser({...currentUser,...payload});
              localStorage.setItem("currentuser",JSON.stringify(payload))
              navigate(`admin-Profile/${currentUser.email}`)
          }
          else if(message==="user exists")
          {
              navigate(`admin-Profile/${currentUser.email}`)
          }
          else
          {
            setError(message)
          }
      }
    }
    catch(err)
    {
          setError(err.message)
    }
  }
  return (
    <div>
      {isSignedIn === false && (
        <div className='h-screen w-full bg-cover bg-center bg-no-repeat bg-[url(https://img.freepik.com/free-photo/empty-space-writing-text-office-supplies-against-pink-backdrop_23-2148042083.jpg)]'>
          <div className='flex flex-col place-items-start justify-center gap-5'>
            <h1 className='text-8xl font-bold text-gray-800' style={{paddingTop:"270px",paddingLeft:"300px"}}>WELCOME TO BLOG...</h1>
            <h2 className='text-3xl text-gray-800' style={{paddingLeft:"300px"}}>-Share, inspire, and build your legacy with words</h2>
          </div>
        </div>
      )}
      {isSignedIn === true && (
      <div className="p-4 flex flex-col items-center justify-center"style={{ padding: "120px" }}>
        <div className='flex bg-gray-700 w-[900px] items-center justify-center gap-7 rounded-4xl text-white font-semibold' style={{ padding: "20px" ,margin:"9px"}}>
          <img src={user.imageUrl} className="w-19 rounded-4xl" alt="" />
          <h1 className="text-3xl">{user?.emailAddresses[0].emailAddress}</h1>
        </div>
        <div>
            <h1 className='text-3xl font-semibold mb-4 '>Select your role</h1>
        </div>
        {error.length !== 0 && (
            <p
              className="text-lg fs-5 text-red-500"
              style={{ fontFamily: "sans-serif",margin:"5px" }}
            >
              **{error}
            </p>
          )}
        <div className='flex bg-gray-700 w-[900px] items-center justify-evenly gap-2 text-3xl rounded-4xl text-white font-semibold' style={{ padding: "20px" ,margin:"8px"}}>
            <div className='flex gap-2 items-center justify-center '>
              <input type="radio" name="role" id="author" value="author" className='flex w-5 h-5 gap-1' onChange={onSubmit}/>
              <label htmlFor="author">Author</label>
            </div>
            <div className='flex gap-2 items-center justify-center '>
              <input type="radio" name="role" id="user" value="user" className='flex w-5 h-5 gap-1' onChange={onSubmit}/>
              <label htmlFor="user">User</label>
            </div>
            <div className='flex gap-2 items-center justify-center '>
              <input type="radio" name="role" id="admin" value="admin" className='flex w-5 h-5 gap-1' onChange={onSubmit}/>
              <label htmlFor="user">Admin</label>
            </div>
        </div>
      </div>
      )}
    </div>
  );
}

export default Home;
