import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Produto from "../../../models/Produto";
import { buscar, deletar } from "../../../services/services";
import { ClipLoader } from "react-spinners";

function DeletarProduto() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [produto, setProduto] = useState<Produto>({
    id: 0,
    nome: "",
    descricao: "",
    preco: 0,
    foto: "",
    categoriaId: 0,
  });

  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    try {
      await buscar(`/produtos/${id}`, setProduto, {});
    } catch (error: any) {
      console.error("Erro ao buscar:", error);
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  async function deletarProduto() {
    setIsLoading(true);

    try {
      await deletar(`/produtos/${id}`, {});
      alert("Produto apagado com sucesso");
    } catch (error: any) {
      console.error("Erro:", error);
      alert("Erro ao deletar o produto.");
    }

    setIsLoading(false);
    retornar();
  }

  function retornar() {
    navigate("/produtos");
  }

  return (
    <div className="container w-1/3 mx-auto">
      <h1 className="text-4xl text-center my-4">Deletar Produto</h1>

      <p className="text-center font-semibold mb-4">
        Você tem certeza de que deseja apagar o produto a seguir?
      </p>

      <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
        <header className="py-2 px-6 bg-amber-600 text-white font-bold text-2xl">
          {produto.nome}
        </header>
        <div className="p-4">
          <p className="text-xl h-full">{produto.descricao}</p>
          <p className="text-lg">R$ {produto.preco.toFixed(2)}</p>
        </div>
        <div className="flex">
          <button
            className="text-white bg-red-500 hover:bg-red-600 w-full py-2 font-semibold"
            onClick={retornar}
          >
            Não
          </button>
          <button
            className="w-full text-white bg-amber-500 
                        hover:bg-amber-600 flex items-center justify-center font-semibold"
            onClick={deletarProduto}
          >
            {isLoading ? (
              <ClipLoader color="#ffffff" size={24} />
            ) : (
              <span>Sim</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarProduto;
