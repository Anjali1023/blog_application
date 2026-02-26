import {NavLink,Outlet} from 'react-router-dom'
import {React,useState,useRef,useEffect}from 'react'
import { IoMdArrowDropdown } from "react-icons/io";


function AdminProfile() {
  const [isOpen, setOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [error,setError]=useState('')
  
    function toggleDropdown() {
        setOpen(!isOpen);
      }
    
      // function categoryWiseArticle()
      // {
      //   setCategory(!category)
      // }
      // Close dropdown when clicking outside
      useEffect(() => {
        const handleClickOutside = (event) => {
          if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setOpen(false);
          }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
          document.removeEventListener("mousedown", handleClickOutside);
        };
      }, []);
    
      // function gotoCategory(item) {
      //   navigate(`/category/${item.toLowerCase()}`, { state: item });
      // }
    
    
      const options = ["Technology", "AI", "ML", "BhagavadGita", "Environment"];
  return (
    <div className=''>
              <ul className='flex flex-row items-center justify-around text-2xl' style={{ padding: "5px"}}>
                <li style={{ position: "relative", display: "flex", alignItems: "center"}} ref={dropdownRef} className="flex flex-row flex-wrap items-center justify-center">
                                    <NavLink to="articles" className='text-2xl 'style={{ textDecoration: "none", color: "#333" }}>
                                      Articles
                                    </NavLink>
                                    <button onClick={toggleDropdown} style={{ paddingTop: "8px", cursor: "pointer" }}>
                                      <IoMdArrowDropdown size={24} color="#333" />
                                    </button>
                          
                                    {isOpen && (
                                      <div style={{
                                        position: "absolute",
                                        left: "50%",
                                        top: "40px",
                                        transform:"translateX(-50%)",
                                        width: "200px",
                                        background: "white",
                                        border: "1px solid #ddd",
                                        borderRadius: "5px",
                                        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
                                        zIndex: "1000",
                                        padding: "5px",
                                      }} className=''>
                                        
                                        <ul style={{ listStyle: "none", padding: "0", margin: "0" }} className="flex flex-col flex-wrap">
                                          {options.map((item, index) => (
                                            <NavLink to="categoryId" state={item} key={index}>
                                            <li key={index} style={{
                                              padding: "10px",
                                              cursor: "pointer",
                                              borderBottom: index !== options.length - 1 ? "1px solid #eee" : "none",
                                              transition: "background 0.2s",
                                            }}
                                              onMouseEnter={(e) => e.target.style.background = "#f1f1f1"}
                                              onMouseLeave={(e) => e.target.style.background = "transparent"}
                                            >
                                              {item}
                                            </li>
                                            </NavLink>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                  </li>
                <li>
                  <NavLink to="userprofiles">Users</NavLink>
                </li>
                <li>
                  <NavLink to="authorprofiles">Authors</NavLink>
                </li>
              </ul>
              <div>
                  <Outlet />
              </div>
    </div>
  )
}

export default AdminProfile