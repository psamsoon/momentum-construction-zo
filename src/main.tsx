import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import AboutUs from "./pages/AboutUs";
import Products from "./pages/Products";
import Projects from "./pages/Projects";
import Clients from "./pages/Clients";
import ContactUs from "./pages/ContactUs";

export default function RootApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/products" element={<Products />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/contact-us" element={<ContactUs />} />
      </Routes>
    </BrowserRouter>
  );
}
