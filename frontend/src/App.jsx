import { BrowserRouter, Routes, Route } from "react-router-dom"

import CadastroOfc from "./cadastroOfc"
import Login from "./login"
import PagOfc from "./pagOfc"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route path="/cadastro" element={<CadastroOfc />} />

        <Route path="/pagOfc" element={<PagOfc />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
