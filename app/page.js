import Image from "next/image";

export default function Home() {
  return (
          <div className="min-h-screen bg-[#d8b78a]">
            <header className="bg-black py-6 border-b border-[#C89B3C]">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-5">
          
          <h1 className="text-3xl font-bold text-[#C89B3C]"> Padaria Fino sabor</h1>
          <p className="text-center  text-white mt-2">Quitanda e Padaria</p>

        </div>
       </header>
   
      <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="text-5xl font-bold text-[#C89B3C]">
            Pães fresquinhos todos os dias
          </h2>

          <p className="text-gray-600 mt-6 text-lg">
            Sabores irresistíveis preparados com ingredientes selecionados.
          </p>

          <button className="mt-8 bg-[#C89B3C] text-white px-8 py-3 rounded-xl hover:bg-[#C89B3C]">
            Faça seu pedido
          </button>
        </div>

        <div className="flex-1">
          <img
            src="/café.jpg"
            alt="Pães"
            className="rounded-3xl shadow-xl w-full h-420px object-cover"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center text-[#C89B3C] mb-10">
          Produtos
        </h2>
          <div className="grid md:grid-cols-3 gap-8">
  
  <div className="shadow-lg overflow-hidden bg-black border border-[#C89B3C] rounded-2xl p-5 text-white">
    <img
      src="/paofrances.jpeg"
      alt="Pão Francês"
      className="h-60 w-full object-cover"
    />

    <div className="p-6">
      <h3 className="text-2xl font-bold">Pão Francês</h3>
      <p className="text-[#C89B3C] text-xl font-semibold mt-2">
        R$ 0,90
      </p>

      <button className="mt-5 w-full  bg-[#C89B3C] text-black px-6 py-3 rounded-xl font-semibold  hover:opacity-90">
        Comprar
      </button>
    </div>
  </div>

  
  <div className="bg-black border border-[#C89B3C] rounded-2xl p-5 text-white">
    <img
      src="/croissat.jpg"
      alt="Croissant"
      className="h-60 w-full object-cover"
    />

    <div className="p-6">
      <h3 className="text-2xl font-bold">Croissant</h3>
      <p className="text-[#C89B3C] text-xl font-semibold mt-2">
        R$ 8,00
      </p>

      <button className="bg-[#C89B3C] text-black px-6 py-3 rounded-xl font-semibold  hover:opacity-90">
        Comprar
      </button>
    </div>
  </div>

 
  <div className="bg-black border border-[#C89B3C] rounded-2xl p-5 text-white">
    <img
      src="/Bolo.jpg"
      alt="Bolo de Chocolate"
      className="h-60 w-full object-cover"
    />

    <div className="p-6">
      <h3 className="text-2xl font-bold">Bolo de Chocolate</h3>
      <p className="text-[#C89B3C] text-xl font-semibold mt-2">
        R$ 35,00
      </p>

      <button className="bg-[#C89B3C] text-black px-6 py-3 rounded-xl font-semibold  hover:opacity-90">
        Comprar
      </button>
    </div>
  </div>
      
      <div className="bg-black border border-[#C89B3C] rounded-2xl p-5 text-white">
    <img
      src="/casadinho.jpg"
      alt="Bolo de Chocolate"
      className="h-60 w-full object-cover"
    />

    <div className="p-6">
      <h3 className="text-2xl font-bold">casadinho</h3>
      <p className="text-[#C89B3C] text-xl font-semibold mt-2">
        R$ 30,00
      </p>

      <button className="bg-[#C89B3C] text-black px-6 py-3 rounded-xl font-semibold  hover:opacity-90">
        Comprar
      </button>
    </div>
  </div>
      
         <div className="bg-black border border-[#C89B3C] rounded-2xl p-5 text-white">
    <img
      src="/paodequeijo.jpg"
      alt="pão de queijo"
      className="h-60 w-full object-cover"
    />

    <div className="p-6">
      <h3 className="text-2xl font-bold">Pão de Queijo</h3>
      <p className="text-[#C89B3C] text-xl font-semibold mt-2">
        R$ 20,00
      </p>

      <button className="bg-[#C89B3C] text-black px-6 py-3 rounded-xl font-semibold  hover:opacity-90">
        Comprar
      </button>
    </div>
  </div>
     
    <div className="bg-black border border-[#C89B3C] rounded-2xl p-5 text-white">
    <img
      src="/pudim.webp"
      alt="pudim"
      className="h-60 w-full object-cover"
    />

    <div className="p-6">
      <h3 className="text-2xl font-bold">Pudim</h3>
      <p className="text-[#C89B3C] text-xl font-semibold mt-2">
        R$ 40,00
      </p>

      <button className="bg-[#C89B3C] text-black px-6 py-3 rounded-xl font-semibold  hover:opacity-90">
        Comprar
      </button>
    </div>
  </div>

  </div>

        </section>
      <footer className="bg-black text-white py-8 text-center">
        <h3 className="text-2xl font-bold">Padaria Fino Sabor</h3>
        <p className="mt-2">📍 , 123</p>
        <p>📞 (35) 99999-9999</p>
      </footer>
    </div>
  );
}
