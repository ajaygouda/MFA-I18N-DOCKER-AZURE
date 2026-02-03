import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./profile.scss";
import TabPosts from "./TabPosts";
import TabSetting from "./TabSetting";

const Profile = () => {
  const { logout } = useAuth();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("posts");

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <div className="profile">
      {/* User Details */}
      <div className="profile__header">
        <div className="profile__info">
          <div>
            <h2 className="profile__name">{user.username}</h2>
            <p className="profile__email">{user.email}</p>
          </div>
        </div>
        <button className="profile__logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Tabs */}
      <ul className="profile__tabs" role="tablist">
        <li
          className={`profile__tab ${activeTab === "posts" ? "active" : ""}`}
          role="tab"
          aria-selected={activeTab === "posts"}
          onClick={() => setActiveTab("posts")}
        >
          Posts
        </li>
        <li
          className={`profile__tab ${activeTab === "comments" ? "active" : ""}`}
          role="tab"
          aria-selected={activeTab === "comments"}
          onClick={() => setActiveTab("comments")}
        >
          Comments
        </li>
        <li
          className={`profile__tab ${activeTab === "likes" ? "active" : ""}`}
          role="tab"
          aria-selected={activeTab === "likes"}
          onClick={() => setActiveTab("likes")}
        >
          Likes
        </li>
        <li
          className={`profile__tab ${activeTab === "setting" ? "active" : ""}`}
          role="tab"
          aria-selected={activeTab === "setting"}
          onClick={() => setActiveTab("setting")}
        >
          setting
        </li>
      </ul>

      {/* Tab Content */}
      <div className="profile__content" role="tabpanel">
        {activeTab === "posts" && <TabPosts />}
        {activeTab === "comments" && <div>💬 User Comments go here...</div>}
        {activeTab === "likes" && <div>❤️ User Likes go here...</div>}
        {activeTab === "setting" && <TabSetting />}
      </div>
    </div>
  );
};

export default Profile;
