import React from 'react'
import {SignUp} from '@clerk/clerk-react'

function Signup() {
  return (
       
      //  <div className='h-screen w-full bg-cover bg-center bg-no-repeat bg-[url(https://plus.unsplash.com/premium_photo-1661775756810-82dbd209fc95?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cG9ydGZvbGlvJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D)] '>
      //  <div className='backdrop-blur-md min-h-screen'>
      //  <span className='relative left-130 top-30' ><SignUp/></span>
      //  </div>
      // </div>
      <div className='relative z-10 h-screen w-full bg-cover bg-center bg-no-repeat bg-[url(https://plus.unsplash.com/premium_photo-1661775756810-82dbd209fc95?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cG9ydGZvbGlvJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D)]'>
          <div className='backdrop-blur-md min-h-screen '>
          <span className='fixed left-130 top-30' ><SignUp/></span>
          <div className='flex inset-0 flex-col place-items-start justify-center gap-5'>
            <h1 className='text-8xl blur-md' style={{paddingTop:"230px",paddingLeft:"30px"}}>WELCOME </h1>
            <h2 className='text-3xl blur-md' style={{paddingLeft:"50px"}}>-Share, inspire, and build your le</h2>
          </div>
          </div>
        </div>
  )
}

export default Signup