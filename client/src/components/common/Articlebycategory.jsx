import {React,useState,useEffect} from 'react'
import { useLocation ,useNavigate} from "react-router-dom";
import axios from 'axios';

function Articlebycategory() {
  
    const navigate=useNavigate();
    const {state}= useLocation();
    const [articles,setArticles]=useState([])
    const [error,setError]=useState('')

    async function categoryArticles()
    {
        console.log(state)
      let res=await axios.get(`http://localhost:3000/author-api/articles/${state}`)
      if(res.data.message==='category articles')
      {
          setArticles(res.data.payload)
          setError('')
          console.log("hiii")
      }
      else
      {
          setError(res.data.message)
      }
    }

    function gotoArticle(article) {
      navigate(`../${article.articleId}`,{ state:article})
      
    }

    useEffect(()=>{categoryArticles()},[])
    
  return (
    <div className='flex flex-wrap items-center gap-4'>
      {
        articles.map((article,index)=>(
          <div key={index} className='card w-110 p-3 border border-gray-500 rounded-lg shadow-sm hover:shadow-xl f' style={{margin:"20px",padding:"15px"}}>
            <h1 className='text-xl font-semibold' style={{padding:"2px"}}>Title: {article.title}</h1>
            <p className='text-l' style={{margin:"2px"}}>Content: {article.content.substring(0,80)+"..."} </p>
            <button className="group rounded-l bg-gradient-to-b from-white to-stone-200/40 shadow-[0_1px_3px_rgba(0,0,0,0.5)] active:shadow-[0_0px_1px_rgba(0,0,0,0.5)] active:scale-[0.995] " style={{margin:"3px"}} onClick={()=>gotoArticle(article)}>
              <div className="bg-gradient-to-b from-stone-200/40 to-white/80 rounded-[8px] px-2 py-2">
              <div className="flex gap-2 items-center">
                   <span className="font-semibold cursor-pointer" style={{padding:"4px"}}>Read More</span>
              </div>
             </div>
            </button>
            <p style={{padding:"1px"}}>Last Modified on:{article.dateOfModification}</p>
          </div>
        ))
      }
    </div>
  )
}

export default Articlebycategory