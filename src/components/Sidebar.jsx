const SideBar = ({ selectedTab, setSelectedTab }) => {
  return (
    <aside className="w-full md:w-50 bg-gray-900 text-gray-200 h-auto md:h-[calc(100vh-4.5rem)] p-6">
      <div className="mb-6 border-b border-gray-700 pb-3">
        <h2 className="text-lg font-semibold text-white">Menu</h2>
      </div>
      <nav className="flex flex-col gap-3 text-sm">
        <button
          onClick={() => setSelectedTab("Home")}
          className={`text-left hover:text-indigo-400 ${
            selectedTab === "Home" ? "text-indigo-400 font-semibold" : ""
          }`}
        >
          Home
        </button>
        <button
          onClick={() => setSelectedTab("Create")}
          className={`text-left hover:text-indigo-400 ${
            selectedTab === "Create" ? "text-indigo-400 font-semibold" : ""
          }`}
        >
          Create Post
        </button>
      </nav>
    </aside>
  );
};

export default SideBar;
