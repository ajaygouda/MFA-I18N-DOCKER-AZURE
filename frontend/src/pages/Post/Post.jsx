import React from "react";
import "./post.scss";
import usePosts from "../../hooks/usePosts";
import { useNavigate } from "react-router-dom";

// const posts = [
//   {
//     title: "First Post",
//     banner: "https://images.pexels.com/photos/4194663/pexels-photo-4194663.jpeg?_gl=1*11nwtpu*_ga*MTQ2NzMwNzQ5Ny4xNzY4NDYzMTIy*_ga_8JE65Q40S6*czE3Njk4NjExNTIkbzYkZzEkdDE3Njk4NjExNjckajQ1JGwwJGgw",
//     description: "This is the first post description."
//   },
//   {
//     title: "Second Post",
//     banner: "https://images.pexels.com/photos/4194663/pexels-photo-4194663.jpeg?_gl=1*11nwtpu*_ga*MTQ2NzMwNzQ5Ny4xNzY4NDYzMTIy*_ga_8JE65Q40S6*czE3Njk4NjExNTIkbzYkZzEkdDE3Njk4NjExNjckajQ1JGwwJGgw",
//     description: "This is the second post description."
//   },
//   {
//     title: "Third Post",
//     banner: "https://images.pexels.com/photos/4194663/pexels-photo-4194663.jpeg?_gl=1*11nwtpu*_ga*MTQ2NzMwNzQ5Ny4xNzY4NDYzMTIy*_ga_8JE65Q40S6*czE3Njk4NjExNTIkbzYkZzEkdDE3Njk4NjExNjckajQ1JGwwJGgw",
//     description: "This is the third post description."
//   },
//   {
//     title: "Fourth Post",
//     banner: "https://images.pexels.com/photos/4194663/pexels-photo-4194663.jpeg?_gl=1*11nwtpu*_ga*MTQ2NzMwNzQ5Ny4xNzY4NDYzMTIy*_ga_8JE65Q40S6*czE3Njk4NjExNTIkbzYkZzEkdDE3Njk4NjExNjckajQ1JGwwJGgw",
//     description: "This is the fourth post description."
//   },
//   {
//     title: "Fifth Post",
//     banner: "https://images.pexels.com/photos/4194663/pexels-photo-4194663.jpeg?_gl=1*11nwtpu*_ga*MTQ2NzMwNzQ5Ny4xNzY4NDYzMTIy*_ga_8JE65Q40S6*czE3Njk4NjExNTIkbzYkZzEkdDE3Njk4NjExNjckajQ1JGwwJGgw",
//     description: "This is the fifth post description."
//   }
// ];

export default function Post() {
  const { posts } = usePosts();
  const navigate = useNavigate();
  console.log("Posts in Post component:", posts);
  return (
    <div className="posts">
      {posts.map((post, index) => (
        <div onClick={() => navigate(`/posts/${post._id}`)} key={index} className="post-card">
          <img src={"https://images.pexels.com/photos/4194663/pexels-photo-4194663.jpeg?_gl=1*11nwtpu*_ga*MTQ2NzMwNzQ5Ny4xNzY4NDYzMTIy*_ga_8JE65Q40S6*czE3Njk4NjExNTIkbzYkZzEkdDE3Njk4NjExNjckajQ1JGwwJGgw"} alt={post.title} className="post-card__banner" />
          <div className="post-card__content">
            <h3 className="post-card__title">{post.title}</h3>
            <p className="post-card__description">{post.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
