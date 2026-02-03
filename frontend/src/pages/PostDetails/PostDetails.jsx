import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./postDetails.scss";

export default function PostDetail() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/posts/${id}`, {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include"
                });
                const data = await res.json();
                setPost(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [id]);

    if (loading) return <p>Loading post...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!post) return <p>No post found</p>;

    return (
        <div className="post-detail">
            <img
                src="https://images.pexels.com/photos/4194663/pexels-photo-4194663.jpeg"
                alt={post.title}
                className="post-detail__banner"
            />

            <h2 className="post-detail__title">{post.title}</h2>
            <p className="post-detail__body">{post.body}</p>
            <small className="post-detail__author">By {post.author}</small>
            <p className="post-detail__likes">Likes: {post.likes}</p>
            <p className="post-detail__tags">Tags: {post.tags?.join(", ")}</p>

            <h3 className="post-detail__comments-title">Comments</h3>
            {post.comments?.length > 0 ? (
                <ul className="post-detail__comments">
                    {post.comments.map((c) => (
                        <li key={c._id} className="post-detail__comment">
                            {c.text}
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="post-detail__no-comments">No comments yet</p>
            )}
        </div>

    );
}
