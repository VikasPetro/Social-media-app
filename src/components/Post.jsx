import React, { useContext } from "react";
import { PostList } from "../Store/Post-list-store";
const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);

  return (
    <div className="relative max-w-md mx-auto bg-white shadow-md rounded-lg p-4 mt-6 flex flex-col justify-between">
      <div className="absolute top-2 right-2 bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md">
        ❤️ {post.reaction}
      </div>
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h2>
        <p className="text-sm text-gray-500 mb-2">Post No. {post.id}</p>
        <p className="text-gray-700 mb-3">{post.body}</p>
        <div className="flex flex-wrap gap-2 mb-2">
          {post.tags?.map((tag, index) => (
            <span
              key={index}
              className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      </div>
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => deletePost(post.id)}
          className="text-gray-400 hover:text-red-500 text-sm transition-colors"
        >
          🗑️
        </button>

        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-1 rounded-md text-sm transition-colors">
          Read More
        </button>
      </div>
    </div>
  );
};

export default Post;
