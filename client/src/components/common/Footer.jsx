import React from 'react'

function Footer() {
  return (
    <footer style={{ padding: "20px" }} className=" bg-gray-700 text-white">
    <div className="container mx-auto text-center" >
      <h4 className="text-xl font-bold" style={{paddingBottom:"10px"}}> Stay Connected</h4>
      <div className="flex justify-center gap-4 mt-4">
        <a
          href="#"
          style={{ padding: "10px" }}
          className="text-white transition-colors text-xl"
        >
          Facebook
        </a>
        <a
          href="#"
          style={{ padding: "10px" }}
          className="text-white transition-colors text-xl"
        >
          Twitter
        </a>
        <a
          href="#"
          style={{ padding: "10px" }}
          className="text-white transition-colors text-xl"
        >
          Instagram
        </a>
        <a
          href="#"
          style={{ padding: "10px" }}
          className="text-white transition-colors text-xl"
        >
          LinkedIn
        </a>
      </div>
      <p className="text-lg" style={{ margin: "10px" }}>
        © {new Date().getFullYear()} BlogPost. All rights reserved.
      </p>
    </div>
  </footer>
  )
}

export default Footer