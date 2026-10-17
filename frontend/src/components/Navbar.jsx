import { Menu, X } from "lucide-react";
import { FaUserCircle } from "react-icons/fa";

const Navbar = ({ toggleSidebar, sidebarOpen }) => {
  return (
    <nav className="bg-purple-200 shadow-md px-6 py-4 flex items-center justify-between rounded-md m-2">
      <button onClick={toggleSidebar}>
        {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
      <h1 className="text-xl font-bold text-purple-700">FINICIA</h1>
      <FaUserCircle className="text-3xl text-purple-800" />
    </nav>
  );
};

export default Navbar;