import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

function UserAuthor({ children }) {
  const [currentUser, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    profileImageUrl: '',
    role: ''
  });

  useEffect(() => {
    const userInStorage = localStorage.getItem('currentuser');
    if (userInStorage) {
      setUser(JSON.parse(userInStorage));
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ currentUser, setUser }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default UserAuthor;
