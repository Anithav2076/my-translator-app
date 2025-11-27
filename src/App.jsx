import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Translator from "./pages/Translator";
import RandomString from "./pages/RandomString";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Translator />} />
        <Route path="/random" element={<RandomString />} />
      </Routes>
    </BrowserRouter>
  );
}
