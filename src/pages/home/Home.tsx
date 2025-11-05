import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SyncLoader } from "react-spinners";
import type Produto from "../../models/Produto";
import { buscar } from "../../services/services";

function Home() {
  const navigate = useNavigate();
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    buscarProdutos();
  }, []);

  async function buscarProdutos() {
    try {
      setIsLoading(true);
      await buscar("/produtos", setProdutos, {});
    } catch (error: any) {
      console.error("Erro ao buscar produtos:", error);
    } finally {
      setIsLoading(false);
    }
  }

  // Mostrar só os 3 últimos produtos
  const produtosRecentes = produtos.slice(-3).reverse();

  return (
    <>
      <div className="bg-amber-50 min-h-screen flex flex-col justify-center">
        {/* Seção principal */}
        <div className="flex justify-center">
          <div className="container grid grid-cols-2 text-white">
            <div className="flex flex-col gap-4 items-center justify-center py-4">
              <h2 className="text-2xl font-bold text-amber-900 mb-4">
                Bem-vindo à Farmácia
              </h2>

              <div className="flex justify-around gap-4 mt-4">
                <button
                  onClick={() => navigate("/produtos")}
                  className="bg-amber-600 text-white px-6 py-2 rounded font-bold hover:bg-amber-700 transition"
                >
                  Ver Produtos
                </button>
                <button
                  onClick={() => navigate("/categorias")}
                  className="bg-amber-600 text-white px-6 py-2 rounded font-bold hover:bg-amber-700 transition"
                >
                  Ver Categorias
                </button>
              </div>
            </div>

            <div className="flex justify-center items-center">
              <div className="relative">
                <div className="inset-0 bg-linear-to-r from-amber-700 via-yellow-600 to-amber-800 rounded-3xl blur-2xl opacity-75 animate-pulse"></div>
                <img
                  src="https://static.vecteezy.com/ti/vetor-gratis/p1/6685039-prateleiras-farmacia-com-medicamentos-medicos-ilustracao-vetor.jpg"
                  alt="Farmácia"
                  className="w-2/3 rounded-3xl shadow-2xl relative z-10 border-4 border-yellow-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Seção de produtos recentes */}
        <div className="flex justify-center mt-12 pb-8">
          <div className="container">
            <h2 className="text-3xl font-bold text-amber-900 mb-6 text-center">
              Produtos Recentes
            </h2>

            {isLoading ? (
              <div className="flex justify-center">
                <SyncLoader color="#b45309" size={32} />
              </div>
            ) : produtosRecentes.length === 0 ? (
              <p className="text-center text-amber-900 text-lg">
                Nenhum produto cadastrado ainda.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {produtosRecentes.map((produto) => (
                  <div
                    key={produto.id}
                    className="bg-white rounded-lg shadow-lg p-4 hover:shadow-xl transition"
                  >
                    <h3 className="text-xl font-bold text-amber-900 mb-2">
                      {produto.nome}
                    </h3>
                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {produto.descricao}
                    </p>
                    <p className="text-2xl font-bold text-amber-600 mb-4">
                      R$ {produto.preco.toFixed(2)}
                    </p>
                    <button
                      onClick={() => navigate("/produtos")}
                      className="w-full bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600 transition font-semibold"
                    >
                      Ver Mais
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
