import { Menu, ShoppingCart, Store } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useResolvedPath } from "react-router-dom";
import { useProductStore } from "../store/useProductStore.js";
import ThemeSelector from "./ThemeSelector.jsx";

function Navbar() {
  const products = useProductStore((state) => state.products);
  const navbarRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useResolvedPath("");
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div
      className="sticky top-0 z-50 border-base-300 border-b bg-base-200/70 shadow-sm backdrop-blur"
      ref={navbarRef}
    >
      <div className="navbar mx-auto max-w-7xl">
        <div className="navbar-start">
          <div className="relative">
            <button
              aria-expanded={mobileMenuOpen}
              aria-label="Mở menu điều hướng"
              className="btn btn-ghost lg:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              type="button"
            >
              <Menu className="size-5" />
            </button>
            {mobileMenuOpen && (
              <ul className="menu absolute top-full left-0 z-50 mt-3 w-52 rounded-box bg-base-100 p-2 shadow">
                <li>
                  <Link onClick={() => setMobileMenuOpen(false)} to="/">
                    Trang chủ
                  </Link>
                </li>
              </ul>
            )}
          </div>
          <Link className="btn btn-ghost text-xl" to="/">
            <Store className="size-5" />
            Product Store
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <Link to="/">Trang chủ</Link>
            </li>
          </ul>
        </div>

        <div className="navbar-end">
          <ThemeSelector />
          {isHomePage && (
            <Link
              aria-label={`Giỏ hàng, ${products.length} sản phẩm`}
              className="btn btn-circle btn-ghost relative"
              to="/"
            >
              <ShoppingCart className="size-5" />
              <span className="badge badge-primary badge-sm absolute -top-1 -right-1">
                {products.length}
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
