import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import NavBar from "./components/navbar/NavBar";

// Categorias
import ListaCategoria from "./components/categoria/listarcategorias/ListaCategoria";
import FormCategoria from "./components/categoria/formcategoria/FormCategoria";
import DeletarCategoria from "./components/categoria/deletarcategoria/DeletarCategoria";

// Produtos
import FormProduto from "./components/produto/formproduto/FormProduto";
import DeletarProduto from "./components/produto/deletarproduto/DeletarProduto";
import ListarProduto from "./components/produto/listarproduto/ListarProduto";

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <div className="min-h[80vh]">
          <Routes>
            {/* Home */}
            <Route path="/home" element={<Home />} />
            <Route path="/" element={<Home />} />

            {/* Categorias */}
            <Route path="/categorias" element={<ListaCategoria />} />
            <Route path="/cadastrarcategoria" element={<FormCategoria />} />
            <Route path="/editarcategoria/:id" element={<FormCategoria />} />
            <Route
              path="/deletarcategoria/:id"
              element={<DeletarCategoria />}
            />

            {/* Produtos */}
            <Route path="/produtos" element={<ListarProduto />} />
            <Route path="/cadastrarproduto" element={<FormProduto />} />
            <Route path="/editarproduto/:id" element={<FormProduto />} />
            <Route path="/deletarproduto/:id" element={<DeletarProduto />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
