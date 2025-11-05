import { useNavigate } from "react-router-dom";
import type Categoria from "../../../models/Categoria";

interface CardCategoriaProps {
  categoria: Categoria;
}

function CardCategoria({ categoria }: CardCategoriaProps) {
  const navigate = useNavigate();

  return (
    <div className="border rounded-lg p-4 bg-white shadow-md">
      <h3 className="text-xl font-bold mb-2">{categoria.nome}</h3>
      <p className="text-gray-600 mb-4">{categoria.descricao}</p>
      <div className="flex gap-2">
        <button
          onClick={() => navigate(`/editarcategoria/${categoria.id}`)}
          className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600"
        >
          Editar
        </button>
        <button
          onClick={() => navigate(`/deletarcategoria/${categoria.id}`)}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Deletar
        </button>
      </div>
    </div>
  );
}

export default CardCategoria;
