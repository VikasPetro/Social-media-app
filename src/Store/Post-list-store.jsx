import React, { createContext, useReducer } from "react";
import Post from "../components/Post";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

  const postListReducer = (currPostList, action) => {
  switch (action.type) {
    case "ADD_POST":
      return [action.payload, ...currPostList];
    case "DELETE_POST":
      return currPostList.filter((post) => post.id !== action.payload);

    default:
      return currPostList;
  }
  }
// const DEFAULT_POST_LIST = [
//   {
//     id : "1",
//     title: "going to gym",
//     body : "6 mahine ruk ja meri body banne wali hai",
//     reaction: 2,
//     userId : "vikas-911",
//     tags :["motivation","hardwork","bodybuliding"]
//   },
//   {
//     id : "2",
//     title: "going to home",
//     body : "6 mahine ruk ja meri body nahi banne wali hai ",
//     reaction: 3,
//     userId : "vikas-911",
//     tags :["demotivation","lazywork","bodydestroying"]
//   }
// ]
const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);

  const addPost = (User, Title, Description, Tags ) => {
    dispatchPostList({ type: "ADD_POST", payload:{
      id: Date.now(),
      title: Title,
      body: Description,  
      userId: User,
      tags: Tags
    },
   });
  };

  const deletePost = (postId) => {
    dispatchPostList({ type: "DELETE_POST", payload: postId });
  };

  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

export default PostListProvider;
