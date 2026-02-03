import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../Layout.jsx';
import Home from '../pages/Home/Home.jsx';
import Posts from '../pages/Post/Post.jsx';
import About from '../pages/About/About.jsx';
import Profile from '../pages/Profile/Profile.jsx';
import Login from '../pages/auth/Login.jsx';
import Signup from '../pages/auth/Signup.jsx';
import RouteGuard from './RouteGuard.jsx';
import PostDetails from '../pages/PostDetails/PostDetails.jsx';




const AppRoutes = () => {
    return (
        <Routes>
            {/* Layout wraps all public routes */}
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="posts" element={<Posts />} />
                <Route path="posts/:id" element={<PostDetails />} />
                <Route path="about" element={<About />} />

                {/* Protected route: Profile */}
                <Route path="login" element={<RouteGuard requireAuth={false} redirectTo="/profile"> <Login /> </RouteGuard>} />
                <Route path="signup" element={<RouteGuard requireAuth={false} redirectTo="/profile"> <Signup /> </RouteGuard>} />
                <Route path="profile" element={<RouteGuard requireAuth={true} redirectTo="/login"><Profile /></RouteGuard>}/>
            </Route>
        </Routes>
    );
};

export default AppRoutes;
