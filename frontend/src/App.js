import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Components
import NavBar from './components/common/NavBar';
// import PrivateRoute from ';
// import Footer from './pages/Footer.jsx';
import Login from './pages/Login';
import Register from './pages/Register';
import Error from './pages/Error';
// import Dashboard from './pages/Dashboard';
import TaskManager from './pages/TaskManager';
// import DailyActivityView from './components/daily/DailyActivityView';
// import ProductivityDashboard from './components/productivity/ProductivityDashboard';
import Profile from './pages/Profile';
import HomePage from './pages/HomePage';
// import NotFound from './components/layout/NotFound';
// import PrivateRoute from './components/routing/PrivateRoute';
// import HomePage from './components/home/HomePage';



function App() {
  return (
        <div className="min-h-screen flex flex-col bg-cream-300">
          <NavBar />
          <main className="flex-1">
            <Routes>
              <Route path='/' element={<HomePage/>}/>
              <Route path="/login" element={<Login/>} />
              <Route path="/register" element={<Register />} />
              <Route path="/tasks" element ={<TaskManager />} /> 
              {/* <Route path="/" element={
                <PrivateRoute>
                  <Dashboard />
                  <Profile/>

                </PrivateRoute>
              } /> */}
              <Route path='/profile' element = {<Profile/>}/>
              {/* <Route path='/dashboard' element = {<Dashboard/>}/> */}
              {/* <Route path="/404" element={<Error />} /> */}
              {/* <Route path="*" element={<Navigate to="/404" replace />} /> */}
            </Routes>
          </main>
          {/* <Footer /> */}
        </div>
  );
}

export default App;
