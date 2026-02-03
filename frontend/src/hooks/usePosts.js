import React, { useCallback, useEffect } from 'react'

export default function usePosts() {
    const [posts, setPosts] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    const fetchPosts = useCallback(async () => {
        try {
            const res = await fetch("http://localhost:5000/api/posts", {
                method: "GET",
                headers: { "Content-Type": "application/json" },
                credentials: "include"
            });
            const data = await res.json();
            setPosts(data)
        } catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }, [])

    useEffect(() => {
        fetchPosts();
    }, []);

    return { posts, loading, error, refetch: fetchPosts };
}
