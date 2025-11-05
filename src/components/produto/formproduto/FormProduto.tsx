import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buscar, cadastrar, atualizar } from "../../../services/services";
import type Produto from "../../../models/Produto";
import type Categoria from "../../../models/Categoria";

function FormProduto() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

const [produto, setProduto] = useState<Partial<Produto>>({});

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    buscarCategorias();
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  async function buscarCategorias() {
    try {
      await buscar("/categorias", setCategorias, {});
    } catch (error: any) {
      console.error("Erro ao buscar categorias:", error);
    }
  }

  async function buscarPorId(id: string) {
    try {
      await buscar(`/produtos/${id}`, setProduto, {});
    } catch (error: any) {
      console.error("Erro ao buscar:", error);
    }
  }

  function atualizarEstado(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setProduto((prev) => ({
      ...(prev || {}),
      [name]:
        name === "preco"
          ? parseFloat(value)
          : name === "categoriaId"
          ? Number(value)
          : value,
    }));
  }

  // Voltar para listagem
  function retornar() {
    navigate("/produtos");
  }

  // Enviar formulário
  async function gerarNovoProduto(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !produto.nome ||
      !produto.descricao ||
      !produto.preco ||
      !produto.categoriaId
    ) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    setIsLoading(true);

    // Encontrar a categoria selecionada
    const categoriaSelecionada = categorias.find(
      (cat) => cat.id === Number(produto.categoriaId)
    );

    if (!categoriaSelecionada) {
      alert("Categoria inválida!");
      setIsLoading(false);
      return;
    }

    if (id !== undefined) {
      // EDITAR
      try {
        const dados = {
          id: Number(id),
          nome: produto.nome,
          descricao: produto.descricao,
          preco: Number(produto.preco),
          foto: produto.foto || "",
          categoria: categoriaSelecionada,
        };
        console.log("Editando:", JSON.stringify(dados, null, 2));
        await atualizar(`/produtos/${id}`, dados, setProduto, {});
        alert("Produto atualizado com sucesso!");
      } catch (error: any) {
        console.error("Erro:", error.response?.data);
        alert("Erro ao atualizar produto.");
      }
    } else {
      // CRIAR
      try {
        const dados = {
          nome: produto.nome,
          descricao: produto.descricao,
          preco: Number(produto.preco),
          foto: produto.foto || "",
          categoria: categoriaSelecionada,
        };
        console.log("Criando:", JSON.stringify(dados, null, 2));
        await cadastrar(`/produtos`, dados, setProduto);
        alert("Produto cadastrado com sucesso!");
      } catch (error: any) {
        console.error("Erro:", error.response?.data);
        alert("Erro ao cadastrar produto.");
      }
    }

    setIsLoading(false);
    retornar();
  }



  return (
    <div className="container flex flex-col items-center justify-center mx-auto">
      <h1 className="text-4xl text-center my-8">
        {id === undefined ? "Cadastrar Produto" : "Editar Produto"}
      </h1>

      <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovoProduto}>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome">Nome</label>
          <input
            type="text"
            id="nome"
            name="nome"
            placeholder="Digite o nome do produto"
            value={produto?.nome || ""}
            onChange={atualizarEstado}
            className="border-2 border-amber-600 rounded p-2"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="descricao">Descrição</label>
          <input
            type="text"
            id="descricao"
            name="descricao"
            placeholder="Descreva aqui seu produto"
            value={produto?.descricao || ""}
            onChange={atualizarEstado}
            className="border-2 border-amber-600 rounded p-2"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="preco">Preço</label>
          <input
            type="number"
            id="preco"
            name="preco"
            placeholder="Digite o preço"
            value={produto?.preco || 0}
            onChange={atualizarEstado}
            step="0.01"
            className="border-2 border-amber-600 rounded p-2"
            required
          />
        </div>

        {/* ✅ SELECT DE CATEGORIAS */}
        <div className="flex flex-col gap-2">
          <label htmlFor="categoriaId">Categoria</label>
          <select
            id="categoriaId"
            name="categoriaId"
            value={produto?.categoriaId || ""}
            onChange={atualizarEstado}
            className="border-2 border-amber-600 rounded p-2"
            required
          >
            <option value="">-- Selecione uma categoria --</option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nome}
              </option>
            ))}
          </select>
        </div>

        <button
          className="rounded text-white bg-amber-500 
                     hover:bg-amber-600 w-1/2 py-2 mx-auto flex justify-center
                     disabled:opacity-50 disabled:cursor-not-allowed"
          type="submit"
          disabled={isLoading}
        >
          {isLoading
            ? "Carregando..."
            : id === undefined
            ? "Cadastrar"
            : "Atualizar"}
        </button>
      </form>
    </div>
  );
}

export default FormProduto;
