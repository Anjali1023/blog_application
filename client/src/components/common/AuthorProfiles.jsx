import { useEffect,React ,useState} from 'react'
import axios from 'axios'
import { MdBlockFlipped } from "react-icons/md";
import { useAuth } from '@clerk/clerk-react'

function AuthorProfiles() {
  const [authorProfiles, setAuthorProfiles] = useState([])
  const [error,setError]=useState('')
  const [author,setAuthor]=useState(true)
  const {getToken}=useAuth()

  async function fetchAuthorProfiles() {
    const token=await getToken()
    //console.log('getusers')
    let res=await axios.get('http://localhost:3000/author-api/authors',
      {
        headers:{
          Authorization:`Bearer ${token}`,
        }
      }
    )
    console.log(res.data)
    if(res.data.message==='all users')
    {
        setAuthorProfiles(res.data.payload)
    }
    else
    {
        setError(res.data.message)
    }
  }
  async function handleBlock(id)
  {
    console.log('block')
    let res=await axios.get(`http://localhost:3000/user-api/users/${id}`)
    let user=res.data.payload
    user.isActive=!user.isActive;
    let res1=await axios.put(`http://localhost:3000/user-api/user/${id}`,user)
    console.log(res1.data.message)
    setAuthorProfiles(prevUsers =>
      prevUsers.map(u => (u._id === id ? { ...u, isActive: user.isActive } : u))
    );
    } 
    /*if(res1.data.message==='block user')
    {
        console.log("blocked successfully")
    }
    else
    {
      setError(res1.data.message)
    }*/
  
  // async function unHandleBlock(id)
  // {
  //   console.log(id)
  //   console.log('unblock')
  //   let res=await axios.get(`http://localhost:3000/author-api/author/${id}`)
  //   let user=res.data.payload
  //   user.isActive=true;
  //   let res1=await axios.put(`http://localhost:3000/author-api/author/${id}`,user)
  //   console.log(res1.data.message)
  // }
  useEffect(()=>{
    fetchAuthorProfiles()
  },[])
  return (
    <div className='flex items-center gap-2'>
      {
        authorProfiles?.map((article,index)=>(
          <div key={index} className='card w-120 p-3 border border-gray-500 rounded-lg shadow-sm hover:shadow-xl f' style={{margin:"20px",padding:"15px"}}>
            <div className='flex items-center justify-around'>
             <div className=''>
                <img src={article.profileImageUrl} alt="" className='w-15 rounded-4xl '/>
             </div>
             <div>
                <h1 className='text-xl font-semibold' style={{padding:"2px"}}>Name: {article.firstName}</h1>
                <p className='text-xl font-semibold' style={{margin:"2px",}}>  Email: {article.email}</p>
             </div>
            </div>
            {
              article.isActive===true ?
              <div className="flex justify-center items-center ">
              <button className="group rounded-l bg-gradient-to-b from-white to-stone-200/40 shadow-[0_1px_3px_rgba(0,0,0,0.5)] active:shadow-[0_0px_1px_rgba(0,0,0,0.5)] active:scale-[0.995] m-3" style={{margin:"10px"}} onClick={() => handleBlock(article._id)}>
                <div className="bg-gradient-to-b from-stone-200/40 to-white/80 rounded-[8px] px-2 py-2">
                  <div className="flex gap-2 items-center">
                    <span className="flex items-center font-semibold p-1 text-xl gap-1 cursor-pointer" style={{padding:"4px"}}><MdBlockFlipped />Block the Author</span>
                  </div>
                </div>
              </button>
            ` </div>:
              <div className="flex justify-center items-center ">
              <button className="group rounded-l bg-gradient-to-b from-white to-stone-200/40 shadow-[0_1px_3px_rgba(0,0,0,0.5)] active:shadow-[0_0px_1px_rgba(0,0,0,0.5)] active:scale-[0.995] m-3" style={{margin:"10px"}} onClick={() => handleBlock(article._id)}>
                <div className="bg-gradient-to-b from-stone-200/40 to-white/80 rounded-[8px] px-2 py-2">
                  <div className="flex gap-2 items-center">
                    <span className="flex items-center font-semibold p-1 text-xl gap-1 cursor-pointer" style={{padding:"4px"}}><MdBlockFlipped />Unblock the Author</span>
                  </div>
                </div>
              </button>
            </div>
            }
          </div>
        ))
      }
    </div>
  )
}

export default AuthorProfiles