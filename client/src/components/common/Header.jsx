import { useContext, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { SiBlogger } from "react-icons/si";
import { useClerk, useUser } from '@clerk/clerk-react';
import { ThemeContext } from "../../context/userAuthor";
import { PiSignOutFill } from "react-icons/pi";

function Header() {
  const { signOut } = useClerk();
  const {currentUser,setUser}= useContext(ThemeContext);
  const { isSignedIn, user, isLoaded } = useUser();
  const navigate = useNavigate();


  async function handleSignOut() {
    await signOut();
    setUser(null);
    navigate('/');
  }
   

  return (
    <nav style={{ padding: "19px" }} className="flex justify-between items-center bg-gray-700 font-medium text-white" >
      <div className="flex items-center gap-1 text-xl font-medium">
        <SiBlogger className="text-white"/>
        <h1>Blog...</h1>
      </div>

      <ul className="flex text-none gap-10 text-xl">
        {!isSignedIn ? (
          <>
            <li>
              <Link to="" className="hover:underline">Home</Link>
            </li>
            <li>
              <Link to="signin" className="hover:underline">Signin</Link>
            </li>
            <li>
              <Link to="signup" className="hover:underline">SignUp</Link>
            </li>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <img src={currentUser.profileImageUrl} className="w-10 rounded-3xl border-2" alt="" />
            <button onClick={handleSignOut} className="flex flex-row text-white px-4 py-2 rounded-md items-center justify-center cursor-pointer">
            <PiSignOutFill className="text-2xl cursor-pointer"/>Sign Out
            </button>
          </div>
        )}
      </ul>
    </nav>
  );
}

export default Header;
