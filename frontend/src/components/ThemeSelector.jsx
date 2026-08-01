import { Check, Palette } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { themes } from "../constants/index.js";
import { useThemeStore } from "../store/useThemeStore.js";

function ThemeSelector() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const activeTheme = themes.find((item) => item.name === theme);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSelectTheme = (name) => {
    setTheme(name);
    setOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        aria-expanded={open}
        aria-haspopup="menu"
        className="btn btn-ghost"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <Palette className="size-5" />
        <span className="hidden md:inline">{activeTheme?.label ?? theme}</span>
      </button>
      {open && (
        <ul className="menu menu-nowrap absolute top-full right-0 z-50 mt-3 max-h-80 w-60 overflow-y-auto rounded-box bg-base-100 p-2 shadow">
          {themes.map((option) => (
            <li
              className={theme === option.name ? "active" : ""}
              key={option.name}
            >
              <button
                className="flex items-center gap-3"
                onClick={() => handleSelectTheme(option.name)}
                type="button"
              >
                <span className="flex gap-1">
                  {option.colors.map((color) => (
                    <span
                      className="size-3 rounded-full"
                      key={color}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
                <span className="flex-1 text-left">{option.label}</span>
                {theme === option.name && <Check className="size-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ThemeSelector;
