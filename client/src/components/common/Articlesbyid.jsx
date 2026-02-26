import React from 'react'
import { useLocation,useNavigate } from 'react-router-dom'
import { ThemeContext } from '../../context/userAuthor'
import { useContext ,useState} from 'react'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import {useForm} from 'react-hook-form'
import axios from 'axios';
import { MdOutlineRestore } from "react-icons/md";
import { useAuth } from '@clerk/clerk-react'

function Articlesbyid() {
  const { state }= useLocation()
  const {currentUser}=useContext(ThemeContext)
  const [error,setError]=useState('')
  const [edit,setEdit]=useState(false)
  const {handleSubmit,register}=useForm()
  const navigate=useNavigate()
  const [currentArticle,setCurrentArticle]=useState(state)
  const {getToken}=useAuth()
  const [userComment,setComment]=useState('')
   
  async function editSubmitSave(article) {
     console.log(article)
     const editedArticle={...state,...article}
     const currentDate = new Date();
     const token=await getToken()
    //add date of modification
     editedArticle.dateOfModification = currentDate.getDate() + "-" + currentDate.getMonth() + "-" + currentDate.getFullYear()

     try{
        let res=await axios.put(`http://localhost:3000/author-api/article/${editedArticle.articleId}`,editedArticle,
          {
            headers:{
              Authorization:`Bearer ${token}`,
            }
          }
        )
        if(res.data.message==="edited article")
        {
            setEdit(false)
            navigate(`/author-profile/${currentUser.email}/${state.articleId}`, { state: res.data.payload })
        }
        else
        {
          setError(res.data.message)
        }
        
     }
     catch(error)
     {
      setError(error.message)
     }
  }

  async function deleteArticle(params) {
    state.isArticleActive=false;
    let res=await axios.put(`http://localhost:3000/author-api/articles/${state.articleId}`,state)
    if(res.data.message==="deleted user")
    {
      setCurrentArticle(res.data.payload)
    }
  }

  async function restoreArticle(params) {
    state.isArticleActive=true;
    let res=await axios.put(`http://localhost:3000/author-api/articles/${state.articleId}`,state)
    if(res.data.message==='deleted user')
    {
        setCurrentArticle(res.data.payload)
    }
  }

  function isEdit()
  {
    setEdit(true)
    console.log(edit)
  }
  console.log(state)

  async function addComment(comm)
  {
      console.log(currentUser)
      comm.nameOfUser=currentUser.firstName;
      comm.profileImageUrl=currentUser.profileImageUrl
      let res=await axios.put(`http://localhost:3000/user-api/comment/${state.articleId}`,comm)
      if(res.data.message==="comment created")
      {
        // Append the new comment to the existing comments array
        const updatedComments = [...state.comments, comm];

        // Update the state with the new comments array
        setCurrentArticle((prevState) => ({
            ...prevState,
            comments: updatedComments,
        }));
        setComment(res.data.message)

      }
      else
      {
        setError(res.data.message)
      }
  }
  return (
    <div>
      {
        edit===false?
        <>
          <div className='flex flex-col items-center justify-center' style={{padding:"10px"}}>
      <div className='card w-300 border-2' style={{margin:"20px",paddingBottom:"20px"}}>
          <h1 className='flex text-3xl font-semibold bg-gray-700 text-white items-center justify-between' style={{padding:"20px"}}>Title: {state.title}....
            {
              (currentUser.role==='author' || currentUser.role==='admin') && <span className='flex items-center gap-2'>
              {
                currentUser.role==='author' && <button onClick={isEdit} className='cursor-pointer'><FaEdit /></button>
              }
              {
                state.isArticleActive===true?<button className='cursor-pointer'><MdDelete  className='w-10' onClick={deleteArticle}/></button>:<button><MdOutlineRestore className='w-10' onClick={restoreArticle}/></button>
              }
            </span>
            }
          </h1>
          <p style={{padding:"20px"}}>Content:{state.content}</p>
          <div style={{paddingLeft:"20px"}}>
          { 
            state.comments.length===0?<p>No Comments Yet...</p>:
            <div>
               {state.comments.map((comment, index) => (
                 <div
                 id="toast-notification"
                 className="w-30% max-w-xs p-4 m-4 text-gray-700 bg-gray-50 rounded-lg shadow dark:bg-gray-900 dark:text-gray-800"
                 role="alert"
                 style={{padding:"4px",margin:"4px"}}
               >
                 <div className="flex flex-col flex-wrap " >
                  <div className="flex items-center gap-3 text-2xl" style={{padding:"2px"}}>
                  <img src={comment.profileImageUrl} className="w-8 rounded-3xl " alt="" />
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                       {comment.nameOfUser}
                  </div>
                  </div>
                   <div className="ms-3 text-sm font-normal" style={{paddingLeft:"10px"}}>
                     
                     <div className="text-lg  font-normal">{comment.comment}</div>
                   </div>
                 </div>
               </div>
               
               ))}
            </div>
          }
          </div>
      </div>
      {
      currentUser.role==='user' && 
      <div className='w-300 card bg-white rounded-md'>
        <form className='flex flex-col' onSubmit={handleSubmit(addComment)}>
        <input type="text" name="comment" id="comment" className=" p-2 border-2 border-gray-600 rounded-md text-lg mb-3" style={{padding:"5px",margin:"7px"}} {...register("comment")}/>
        <button className="bg-gray-700 w-50 rounded-xl font-semibold text-lg text-white cursor-pointer" style={{padding:"7px",margin:"7px"}}>Post Your Comment</button>
        </form>
      </div>
      }
    </div>
        </>:
        <div className='flex items-center justify-center' style={{padding:"35px"}}>
        <form className='card w-300  items-center justify-center border-3' style={{ padding: "10px" }} onSubmit={handleSubmit(editSubmitSave)}>
            <label htmlFor="title" className="block text-gray-700 font-bold">Title:</label>
            <input type="text" id="title" name="title" className="w-full border border-gray-300 rounded-lg "  defaultValue={state.title} {...register("title")}/>

            <label htmlFor="category" className="block text-gray-700 font-bold mb-2" style={{padding:"3px"}}>Category:</label>
            <select id="category" name="category" className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4" defaultValue={state.category} {...register("category")}>
                <option value="tech">Technology</option>
                <option value="ai">AI</option>
                <option value="ml">ML</option>
                <option value="bg">BhagavadGita</option>
                <option value="gr">Enviornment</option>
            </select>

            <label htmlFor="content" className="block text-gray-700 font-bold mb-2" style={{padding:"3px"}}>Content:</label>
            <textarea id="content" name="content" rows="10" className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4" defaultValue={state.content} {...register("content")}></textarea>

            <button type="submit" className="flex items-center justify-center w-50% bg-blue-500 text-white px-3 py-2 rounded-lg font-semibold text-xl hover:bg-blue-600" style={{padding:"3px"}}>Save</button>
        </form>
      </div>
      }
    </div>
  )
}

export default Articlesbyid