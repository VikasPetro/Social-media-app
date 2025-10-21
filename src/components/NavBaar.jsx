

const NavBaar = ()=>{
  return(
    <div className="min-h-18 bg-gray-900 text-white">
      <nav className="flex items-center justify-between px-6 py-4">

        <div className="flex items-center gap-3">
          <img
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
            alt="Your Company"
            className="h-8 w-8"
          />
          <span className="text-lg font-semibold">Your Company</span>
        </div>
        <div className="hidden md:flex gap-6">
          <a href="#" className="hover:text-indigo-400">
            Dashboard
          </a>
          <a href="#" className="hover:text-indigo-400">
            Team
          </a>
          <a href="#" className="hover:text-indigo-400">
            Projects
          </a>
          <a href="#" className="hover:text-indigo-400">
            Calendar
          </a>
        </div>
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search"
            className="hidden md:block px-3 py-1 rounded bg-gray-800 text-sm focus:outline-none"
          />
          <img
  
            alt="Profile"
            className="h-8 w-8 rounded-full bg-gray-700 border border-gray-600"
          />
          <button
            className="md:hidden"
          >
            <svg
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
            </svg>
          </button>
        </div>
      </nav>
     
    </div>
  );
}
export default NavBaar;