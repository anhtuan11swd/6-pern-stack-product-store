import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import { useThemeStore } from "./store/useThemeStore.js";

function App() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className="min-h-screen" data-theme={theme}>
      <Navbar />
      <Toaster position="top-center" />
      <main>
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<ProductPage />} path="/product/:id" />
        </Routes>
      </main>
    </div>
  );
}

export default App;
