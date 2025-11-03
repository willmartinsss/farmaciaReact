import React from "react";

function Home() {
  return (
    <>
      <div className="bg-amber-400 min-h-screen flex justify-center">
        <div className="container grid grid-cols-2 text-white">
          <div className="flex flex-col gap-4 items-center justify-center py-4">
            <div className="flex justify-around gap-4 mt-4">
              <button className="bg-amber-600 text-white px-6 py-2 rounded font-bold hover:bg-amber-700 transition">
                Ver Produtos
              </button>
              <button className="bg-amber-600 text-white px-6 py-2 rounded font-bold hover:bg-amber-700 transition">
                Cadastrar Produto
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
    </>
  );
}

export default Home;
