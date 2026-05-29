import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import IconButton from '@mui/material/IconButton';
import { Link, NavLink } from "react-router";
import { useState } from "react";
import SearchArea from "../components/SearchArea";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md h-16 flex items-center px-4 sm:px-6 lg:px-8">
      {/* Logo */}
      <div className="flex-shrink-0">
        <Link to="/" className="text-orange-600 text-2xl font-bold">
          🛍️ Jumia
        </Link>
      </div>

      {/* Search (hidden on small screens) */}
      <div className="flex-1 hidden sm:flex justify-center">
        <SearchArea />
      </div>

      {/* Desktop Nav */}
      <nav className="hidden sm:flex space-x-4">
        <NavLink
          to="/account"
          className="text-gray-500 hover:bg-orange-500 hover:text-white rounded-md p-2"
        >
          Account
        </NavLink>
        <NavLink
          to="/help"
          className="text-gray-500 hover:bg-orange-500 hover:text-white rounded-md p-2"
        >
          Help
        </NavLink>
        <NavLink
          to="/cart"
          className="text-gray-500 hover:bg-orange-500 hover:text-white rounded-md p-2"
        >
         <IconButton color="primary" aria-label="add to shopping cart">
        <AddShoppingCartIcon />
      </IconButton>Cart
        </NavLink>
      </nav>

      {/* Mobile Hamburger */}
      <button
        className="sm:hidden ml-auto text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "❌" : "☰"}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center space-y-2 py-4 sm:hidden">
          <NavLink
            to="/account"
            className="text-gray-500 hover:bg-orange-500 hover:text-white rounded-md p-2"
            onClick={() => setMenuOpen(false)}
          >
            Account
          </NavLink>
          <NavLink
            to="/help"
            className="text-gray-500 hover:bg-orange-500 hover:text-white rounded-md p-2"
            onClick={() => setMenuOpen(false)}
          >
            Help
          </NavLink>
          <NavLink
            to="/cart"
            className="text-gray-500 hover:bg-orange-500 hover:text-white rounded-md p-2"
            onClick={() => setMenuOpen(false)}
          >
            Cart
          </NavLink>
        </div>
      )}
    </header>
  );
}
