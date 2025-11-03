function Footer() {
  let data = new Date().getFullYear();
  return (
    <>
      <div className="flex justify-center bg-amber-600 text-white">
        <div className="container flex flex-col items-center py-6">
          <p className="text-lg font-bold">
            Dorgaria Ajorau! - Copyright: {data}
          </p>
        </div>
      </div>
    </>
  );
}

export default Footer;
