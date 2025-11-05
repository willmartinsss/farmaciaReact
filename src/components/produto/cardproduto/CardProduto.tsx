import { useNavigate } from "react-router-dom";
import type Produto from "../../../models/Produto";

interface CardProdutoProps {
  produto: Produto;
}

function CardProduto({ produto }: CardProdutoProps) {
  const navigate = useNavigate();

  return (
    <div className="border rounded-lg p-4 bg-white shadow-md">
      <h3 className="text-xl font-bold mb-2">{produto.nome}</h3>
      <p className="text-gray-600 mb-2">{produto.descricao}</p>
      <p className="text-2xl font-bold text-amber-600 mb-4">
        R$ {produto.preco.toFixed(2)}
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => navigate(`/editarproduto/${produto.id}`)}
          className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600"
        >
          Editar
        </button>
        <button
          onClick={() => navigate(`/deletarproduto/${produto.id}`)}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Deletar
        </button>
      </div>
    </div>
  );
}

export default CardProduto;
