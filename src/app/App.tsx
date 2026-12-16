import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Home } from "../pages/Home/Home";
import { Desafio } from "../pages/Desafio/Desafio";
import { Criativo } from "../pages/Criativo/Criativo";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/desafio" element={<Desafio />} />
        <Route path="/criativo" element={<Criativo />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
