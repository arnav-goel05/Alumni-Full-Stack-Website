import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import StudentCouncilAndHouseEvents from './pages/StudentCouncilAndHouseEvents';
import Newsletter from './pages/Newsletter';
import AlumniPosts from './pages/AlumniPosts';
import Alumni from './pages/Alumni';
import Register from './pages/Register';
import CreatePost from './pages/CreatePost';
import Login from './pages/Login';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/studentcouncil-house-events" element={<StudentCouncilAndHouseEvents />} />
        <Route path="/alumni-posts" element={<AlumniPosts />} />
        <Route path="/alumni" element={<Alumni />} />
        <Route path="/join-now" element={<Register />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/login" element={<Login />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/newsletter" element={<Newsletter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
