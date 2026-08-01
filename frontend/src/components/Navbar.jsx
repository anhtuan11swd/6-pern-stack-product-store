import { Menu, Palette, Store } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useThemeStore } from "../store/useThemeStore.js";

const THEMES = [
  { label: "Sáng", value: "light" },
  { label: "Tối", value: "dark" },
  { label: "Bánh Cupcake", value: "cupcake" },
  { label: "Ong Vàng", value: "bumblebee" },
  { label: "Ngọc Lục Bảo", value: "emerald" },
  { label: "Doanh Nghiệp", value: "corporate" },
  { label: "Synthwave", value: "synthwave" },
  { label: "Hoài Cổ", value: "retro" },
  { label: "Cyberpunk", value: "cyberpunk" },
  { label: "Valentine", value: "valentine" },
  { label: "Halloween", value: "halloween" },
  { label: "Khu Vườn", value: "garden" },
  { label: "Rừng Xanh", value: "forest" },
];

const getThemeLabel = (value) =>
  THEMES.find((item) => item.value === value)?.label ?? value;

function Navbar() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);
  const navbarRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSelectTheme = (value) => {
    setTheme(value);
    setThemeMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-50 bg-base-200 shadow-sm" ref={navbarRef}>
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
          <div className="relative">
            <button
              aria-expanded={themeMenuOpen}
              aria-haspopup="menu"
              className="btn btn-ghost"
              onClick={() => setThemeMenuOpen((open) => !open)}
              type="button"
            >
              <Palette className="size-5" />
              <span className="hidden md:inline">{getThemeLabel(theme)}</span>
            </button>
            {themeMenuOpen && (
              <ul className="menu menu-nowrap absolute top-full right-0 z-50 mt-3 max-h-80 w-52 overflow-y-auto rounded-box bg-base-100 p-2 shadow">
                {THEMES.map((item) => (
                  <li
                    className={theme === item.value ? "active" : ""}
                    key={item.value}
                  >
                    <button
                      onClick={() => handleSelectTheme(item.value)}
                      type="button"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
