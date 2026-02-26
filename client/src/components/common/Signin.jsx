import React from 'react'
import { SignIn} from "@clerk/clerk-react";

function Signin() {
  return (
      // <div className='h-screen w-full bg-cover bg-center bg-no-repeat bg-[url(https://plus.unsplash.com/premium_photo-1661775756810-82dbd209fc95?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cG9ydGZvbGlvJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D)] '>
      //     <div className='backdrop-blur-md min-h-screen'>
      //     <span className='relative left-130 top-30' ><SignIn/></span>
      //     </div>
      // </div>
      <div className='relative z-10 h-screen w-full bg-cover bg-center bg-no-repeat bg-[url(https://img.freepik.com/free-photo/empty-space-writing-text-office-supplies-against-pink-backdrop_23-2148042083.jpg)]'>
          <div className='backdrop-blur-sm  min-h-screen '>
          <span className='fixed left-130 top-30' ><SignIn/></span>
          <div className='flex inset-0 flex-col place-items-start justify-center gap-5'>
            {/* <h1 className='text-8xl blur-3xl' style={{paddingTop:"270px",paddingLeft:"300px"}}>WELCOME TO BLOG...</h1>
            <h2 className='text-3xl blur-3xl' style={{paddingLeft:"300px"}}>-Share, inspire, and build your legacy</h2> */}
          </div>
          </div>
        </div>
       
  )
}

export default Signin