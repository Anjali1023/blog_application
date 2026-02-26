import React from 'react';
import {useForm} from 'react-hook-form'
import { ThemeContext } from '../../context/userAuthor';
import { useContext ,useState} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function PostArticle() {
  const navigate=useNavigate()
  const [error,setError]=useState()
  const {currentUser}=useContext(ThemeContext)
  const {handleSubmit,register,formState:{errors}}=useForm()
  async function postArticle(articleob) {
      const authorDat={
        nameOfAuthor:currentUser?.firstName,
        email:currentUser?.email,
        profileImageUrl:currentUser?.imageUrl
      }
      articleob.authorData=authorDat;
      articleob.articleId=Date.now();
      let currentDate = new Date();
      articleob.dateOfCreation = currentDate.getDate() + "-"
      + currentDate.getMonth() + "-"
      + currentDate.getFullYear() + " "
      + currentDate.toLocaleTimeString("en-US", { hour12: true })   

      articleob.dateOfModification = currentDate.getDate() + "-"
      + currentDate.getMonth() + "-"
      + currentDate.getFullYear() + " "
      + currentDate.toLocaleTimeString("en-US", { hour12: true })
      //add comments array
      articleob.comments = [];
      //add article active state
      articleob.isArticleActive = true;
      console.log(currentUser)
      let res=await axios.post('http://localhost:3000/author-api/article',articleob)
      if(res.status===201)
      {
        console.log('created')
        navigate(`/author-Profile/${currentUser.email}/articles`)
      }
      else
      {
        console.log('error')
      }
  }
  return (
      <div className='flex items-center justify-center' style={{padding:"35px"}}>
        <form className='card w-300  items-center justify-center border-3' style={{ padding: "10px" }} onSubmit={handleSubmit(postArticle)}>
            <label htmlFor="title" className="block text-gray-700 font-bold text-xl" style={{padding:"2px"}}>Title:</label>
            <input type="text" id="title" name="title" className="w-full border border-gray-300 rounded-lg"style={{padding:"2px"}} {...register("title")} required />

            <label htmlFor="category" className="block text-gray-700 font-bold text-xl mb-2" style={{padding:"3px"}}>Category:</label>
            <select id="category" name="category" className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4" style={{padding:"2px"}} {...register("category")} required>
                <option value="tech">Technology</option>
                <option value="ai">AI</option>
                <option value="ml">ML</option>
                <option value="bg">BhagavadGita</option>
                <option value="gr">Enviornment</option>
            </select>

            <label htmlFor="content" className="block text-gray-700 font-bold text-xl mb-2" style={{padding:"3px"}}>Content:</label>
            <textarea id="content" name="content" rows="10" className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4" style={{padding:"2px"}} {...register("content")} required></textarea>

            <div className='flex items-center justify-center'>
                <button type="submit" className="w-30 bg-gray-700 items-center text-white px-3 py-2 rounded-lg font-medium hover:bg-gray-700 cursor-pointer" style={{padding:"7px"}}>Submit</button>
            </div>
        </form>
      </div>
  );
}

export default PostArticle;
