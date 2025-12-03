import React, { useState } from 'react';
import { Link , useNavigate, useLocation } from 'react-router-dom';
import main_logo3 from '../../assets/Logo/main_logo4.jpg'
import { useDispatch, useSelector } from 'react-redux';
import {NavbarLinks} from '../../data/navbar-links'
import { logout } from '../../services/operations/authAPI';
import { MdLogout } from "react-icons/md";


const NavBar = () => {
  const {token} = useSelector((state)=>state.auth);
  const {user} = useSelector((state)=>state.profile);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // const navigationItems = [
  //   { text: 'Dashboard', path: '/dashboard' },
  //   { text: 'Task Manager', path: '/tasks' },
  //   { text: 'Daily Activity', path: '/daily' },
  //   { text: 'Productivity', path: '/productivity' },
  //   { text: 'Profile', path: '/profile' }
  // ];

  const handleLogout = () => {
    dispatch(logout(navigate));
    setMenuOpen(false);

  };

  return (
    <header className="bg-cream-100 black">
      <div className="w-11/12 max-w-maxContent mx-auto flex items-center justify-between py-3">
        <Link to="/">
          <img src={main_logo3} width={120} height={42} loading='lazy'/>
        </Link>


        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link to="/" className={`px-3 py-2 rounded ${location.pathname === '/' ? 'bg-white/10' : ''}`} onClick={() => setMobileOpen(false)}>Home</Link>
              {
                NavbarLinks.map((item) => (
                item.title !== "Profile" &&
                <Link
                  key={item.index}
                  to={item.path}
                  className={`px-3 py-1 text-bold rounded ${location.pathname === item.path ? 'bg-white/10' : ''}`}
                >
                  {item.title}
                </Link>
              ))}
              <div className="relative">
                <button
                  className="ml-2 w-8 h-8 rounded-full  flex items-center justify-center text-sm"
                  onClick={() => setMenuOpen((v) => !v)}
                >
                   {user?.image ? (
                      <img
                        src={user.image}
                        alt="User"
                        className="w-full h-full object-cover rounded-full bg-white"
                      />
                      
                    ) : (
                      <span className="text-sm">?</span> // fallback if no image
                    )}
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white text-gray-800 rounded shadow">
                    <Link
                      to="/profile"
                      className="block px-3 py-2 hover:bg-gray-100"
                      onClick={() => setMenuOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      className="block w-full text-left px-3 py-2 hover:bg-gray-100"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/" className="px-3 py-1 rounded hover:bg-white/10">Home</Link>
              <Link to="/about" className="px-3 py-1 rounded hover:bg-white/10">About Us</Link>
              <Link to="/login" className="px-3 py-1 rounded hover:bg-white/10">Login</Link>
              <Link to="/register" className="px-3 py-1 rounded bg-white/10">Register</Link>
            </div>
          )}
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setMobileOpen((v) => !v)}>
          <span className="sr-only">Menu</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-cream-100">
          <div className="w-11/12 max-w-maxContent mx-auto bg-gray-400 h-0.5"></div>
          <div className="w-11/12 max-w-maxContent mx-auto py-2 flex flex-col gap-1">
            {user ? (
              <>
                {NavbarLinks.map((item) => (
                  <div key={item.index} className='flex flex-row items-center '>
                    <div ><item.icon className="text-xl"/></div>
                    <Link key={item.index} to={item.path} className={`px-3 py-2  text-black rounded ${location.pathname === item.path ? 'bg-white/10' : ''}`} onClick={() => setMobileOpen(false)}>
                      {item.title}
                    </Link>
                  </div>
                ))}
                <div className='flex flex-row items-center'>
                  <MdLogout />
                  <button 
                    className="text-left px-3 py-2 rounded hover:bg-white/10" 
                    onClick={() => { 
                      handleLogout();
                      setMobileOpen(false);                       
                    }}>
                      Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/" className="px-3 py-1 rounded hover:bg-white/10">Home</Link>
                <Link to="/about" className="px-3 py-1 rounded hover:bg-white/10">About Us</Link>
                <Link to="/login" className="px-3 py-2 rounded hover:bg-white/10" onClick={() => setMobileOpen(false)}>Login</Link>
                <Link to="/register" className="px-3 py-2 rounded hover:bg-white/10" onClick={() => setMobileOpen(false)}>Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar; 