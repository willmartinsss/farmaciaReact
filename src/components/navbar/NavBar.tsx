function NavBar() {
  return (
    <>
      <div className="bg-amber-500 text-white shadow-lg">
        <div className="container mx-auto flex justify-between items-center px-4 py-4">
          <h2 className="text-2xl font-bold font-permanent">
            Projeto Dorgaria Ajorau!          </h2>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-200 transition">
              Início
            </a>
            <a href="#" className="hover:text-amber-200 transition">
              Produtos
            </a>
            <a href="#" className="hover:text-amber-200 transition">
              Categoria
            </a>
            <a href="#" className="hover:text-amber-200 transition">
              Cadastrar
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default NavBar;
