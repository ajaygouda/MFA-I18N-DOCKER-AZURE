import React, { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import "./addpost.scss";

export default function AddPost({ type, selectedRow, setIsOpen, refresh, setRefresh }) {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        title: selectedRow ? selectedRow.title : "",
        body: selectedRow ? selectedRow.body : "",
        tags: selectedRow ? selectedRow.tags.join(",") : ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                title: formData.title,
                body: formData.body,
                author: user.id,
                tags: formData.tags.split(",").map((tag) => tag.trim())
            };

            let res;
            if (type === "edit") {
                res = await fetch(`http://localhost:5000/api/posts/${selectedRow._id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                    credentials: "include"
                });
            } else {
                res = await fetch("http://localhost:5000/api/posts", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                    credentials: "include"
                });
            }
            if (res.status === 201 || res.ok) {
                setFormData({ title: "", body: "", tags: "" });
                setIsOpen(false)
                setRefresh(!refresh);
            }
        } catch (err) {
            console.error("Error creating post:", err);
        }
    };

    return (
        <div className="addpost">
            <h2 className="addpost__title">Add New Post</h2>
            <form className="addpost__form" onSubmit={handleSubmit}>
                <div className="addpost__form-group">
                    <label className="addpost__label" htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        className="addpost__input"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="addpost__form-group">
                    <label className="addpost__label" htmlFor="body">Description</label>
                    <textarea
                        id="body"
                        name="body"
                        className="addpost__textarea"
                        value={formData.body}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="addpost__form-group">
                    <label className="addpost__label" htmlFor="tags">Tags (comma separated)</label>
                    <input
                        type="text"
                        id="tags"
                        name="tags"
                        className="addpost__input"
                        value={formData.tags}
                        onChange={handleChange}
                    />
                </div>
                <div className="addpost__form-actions">
                    <button onClick={() => setIsOpen(false)} type="button" className="addpost__btn">Cancel</button>
                    <button type="submit" className="addpost__btn">Submit</button>
                </div>

            </form>
        </div>
    );
}
