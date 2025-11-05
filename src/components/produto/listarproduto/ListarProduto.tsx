import { useEffect, useState } from "react";
import { buscar } from "../../../services/services";
import { useNavigate } from "react-router-dom";
import type Produto from "../../../models/Produto";
import { SyncLoader } from "react-spinners";
import CardProduto from "../cardproduto/CardProduto";

function ListarProduto() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    buscarProdutos();
  }, []);

  async function buscarProdutos() {
    try {
      setIsLoading(true);
      await buscar("/produtos", setProdutos, {});
    } catch (error: any) {
      console.error("Erro ao buscar produtos:", error);
      alert("Erro ao carregar produtos!");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {isLoading && (
        <div className="flex justify-center w-full my-8">
          <SyncLoader color="#b45309" size={32} />
        </div>
      )}

      <div className="flex justify-center w-full my-4">
        <div className="container flex flex-col">
          {!isLoading && produtos.length === 0 && (
            <span className="text-3xl text-center my-8">
              Nenhum Produto foi encontrado!
            </span>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {produtos.map((produto) => (
              <CardProduto key={produto.id} produto={produto} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default ListarProduto;
