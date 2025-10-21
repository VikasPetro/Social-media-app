import React, { useContext, useRef } from "react";
import { PostList } from "../Store/Post-list-store";
const CreatePost = () => {
  const { addPost } = useContext(PostList);
  const userIdRef = useRef();
  const titleRef = useRef();
  const descriptionRef = useRef();
  const tagsRef = useRef();
 
  const handleSubmit = (e)=>{
    e.preventDefault();
    const User = userIdRef.current.value;
    const Title = titleRef.current.value;
    const Description = descriptionRef.current.value;
    const Tags = tagsRef.current.value.split(" ");
    userIdRef.current.value= "";
    titleRef.current.value= "";
    descriptionRef.current.value= "";
    tagsRef.current.value= "";
    addPost( User, Title, Description, Tags );
  }
  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6 mt-8" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Create a New Post
      </h2>
      <form className="space-y-5">
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            User ID
          </label>
          <input
            type="text"
            ref={userIdRef}
            required
            placeholder="Enter user ID"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Title
          </label>
          <input
            type="text"
            required
            ref={titleRef}
            placeholder="Enter post title"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Description
          </label>
          <textarea
            placeholder="Write your post content here..."
            required
            ref={descriptionRef}
            rows="5"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          ></textarea>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Tags (optional)
          </label>
          <input
            type="text"
            placeholder="e.g. react, node, ui"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            ref={tagsRef}
          />
        </div>
        <div className="text-right">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2 rounded-md transition-colors"
          >
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
