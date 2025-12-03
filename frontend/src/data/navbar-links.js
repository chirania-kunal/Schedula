import { FaUser } from "react-icons/fa6";
import { MdDashboard } from "react-icons/md";
import { FaTasks } from "react-icons/fa";
import { MdCalendarToday } from "react-icons/md";
import { HiTrendingUp } from "react-icons/hi";



export const NavbarLinks = [
  {
    index:0,
    title:'Dashboard',
    path:'/dashboard',
    icon:MdDashboard

  },
  {
    index:1,
    title:'Task Manager',
    path:'/tasks',
    icon:FaTasks
  },
  { 
    index:2,
    title: 'Daily Activity',
    path: '/daily',
    icon:MdCalendarToday 
  },
  { 
    index:3,
    title: 'Productivity',
    path: '/productivity',
    icon: HiTrendingUp
  },
  { 
    index:4,
    title: 'Profile', 
    path: '/profile',
    icon:FaUser
  }
];

