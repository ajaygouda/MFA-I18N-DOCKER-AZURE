import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const RouteGuard = ({ children, requireAuth = false, redirectTo }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (requireAuth && !user) {
        // Not logged in → send to login or signup
        return <Navigate to={redirectTo || "/login"} replace state={{ from: location }} />;
    }

    if (!requireAuth && user) {
        // Already logged in → block login/signup pages
        return <Navigate to={redirectTo || "/dashboard"} replace />;
    }

    return children;
};

export default RouteGuard;
