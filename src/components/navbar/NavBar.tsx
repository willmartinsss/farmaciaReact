import { Link } from "react-router-dom";

function NavBar() {
  return (
    <>
      <div className="w-full flex justify-center py-4 bg-amber-500 text-white shadow-lg">
        <div className="container mx-auto flex justify-between items-center px-4 py-4 gap-6">
          <Link to="/home" className="text-2xl font-bold whitespace-nowrap">
            Projeto Dorgaria Ajorau
          </Link>

          <div className="flex-1 flex justify-center px-4">
            <form className="w-full max-w-md">
              <div className="relative">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-500"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                    />
                  </svg>
                </div>
                <input
                  type="search"
                  id="default-search"
                  className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-white focus:ring-amber-500 focus:border-amber-500"
                  placeholder="Pesquisar..."
                  required
                />
                <button
                  type="submit"
                  className="text-white absolute end-2.5 bottom-0.5 bg-amber-600 hover:bg-amber-700 focus:ring-4 focus:outline-none focus:ring-amber-300 font-medium rounded-lg text-sm px-4 py-1.5"
                >
                  Buscar
                </button>
              </div>
            </form>
          </div>

          <div className="flex gap-6 whitespace-nowrap">
            <Link to="/home" className="hover:text-amber-200 transition">
              Início
            </Link>
            <Link to="/categorias" className="hover:text-amber-200 transition">
              Categorias
            </Link>
            <Link to="/produtos" className="hover:text-amber-200 transition">
              Produtos
            </Link>
            <Link
              to="/cadastrarcategoria"
              className="hover:text-amber-200 transition"
            >
              + Categoria
            </Link>
            <Link
              to="/cadastrarproduto"
              className="hover:text-amber-200 transition"
            >
              + Produto
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default NavBar;
