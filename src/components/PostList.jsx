import { useContext } from "react";
import { PostList as PostListData } from "../Store/Post-list-store";
import Post from "./Post";

const PostList =()=>{
  const {postList} = useContext(PostListData); 
  return (
    <>
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 p-4" >
     {postList.map((post) => (
       <Post key={post.id} post={post}/>
     ))}
     </div>
</>
);
};
export default PostList;