import NavBaar from "./components/NavBaar";
import Footer from "./components/Footer";
import SideBar from "./components/Sidebar";
import CreatePost from "./components/CreatePost";
import PostList from "./components/PostList";
import { useState } from "react";
import PostListProvider from "./Store/Post-list-store";
import "./App.css";

function App() {
  const [selectedTab, setSelectedTab] = useState("Home"); 

  return (
    <PostListProvider>
      <div className="flex flex-col min-h-screen">
      <NavBaar />
      <div className="flex flex-1 bg-gray-100">
        <SideBar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
        <main className="flex-1 p-4">
          {selectedTab === "Home" ? <PostList /> : <CreatePost />}
        </main>
      </div>
      <Footer />
    </div>
     </PostListProvider>
  );
}

export default App;
