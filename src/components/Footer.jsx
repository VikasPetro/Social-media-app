const Footer=()=> {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <h2 className="text-white font-semibold text-lg mb-3">Your Company</h2>
          <p className="text-sm">
            We provide high-quality services and solutions to make your business grow.
          </p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-indigo-400">Home</a></li>
            <li><a href="#" className="hover:text-indigo-400">About</a></li>
            <li><a href="#" className="hover:text-indigo-400">Services</a></li>
            <li><a href="#" className="hover:text-indigo-400">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-indigo-400">Docs</a></li>
            <li><a href="#" className="hover:text-indigo-400">Blog</a></li>
            <li><a href="#" className="hover:text-indigo-400">Support</a></li>
            <li><a href="#" className="hover:text-indigo-400">API</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Stay Connected</h3>
          <p className="text-sm mb-3">Subscribe for the latest updates.</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-3 py-2 rounded bg-gray-800 text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 rounded hover:bg-indigo-500 text-white text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} Your Company. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
