import { useState, useEffect } from "react";


export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [openCart, setOpenCart] = useState(false);
  const [openCheckout, setOpenCheckout] = useState(false);
  const [clientName, setClientName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const API = "http://localhost:3000/pedidos";


  /* =========================
     CATEGORIAS
  ========================= */
  const categories = ["All", "Smash", "Classic", "Vegan", "Combos", "Bebidas", "Petiscos",];

  /* =========================
     PRODUTOS
  ========================= */
  const burgers = [
    {
      id: 1,
      name: "The Inferno Grill",
      price: 14.99,
      category: "Smash",
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
    },
    {
      id: 2,
      name: "Bacon Deluxe",
      price: 16.5,
      category: "Classic",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    },
    {
      id: 3,
      name: "Green Earth (Veggie)",
      price: 13.0,
      category: "Vegan",
      image:
        "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600",
    },

    /* ===== COMBOS ===== */

    {
      id: 4,
      name: "Pitmaster Combo",
      price: 22.0,
      category: "Combos",
      image:
        "https://images.unsplash.com/photo-1550317138-10000687a72b?w=600",
    },
    {
      id: 5,
      name: "Classic Combo",
      price: 19.9,
      category: "Combos",
      image:
        "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600",
    },
    {
      id: 6,
      name: "Smash Duo Combo",
      price: 24.5,
      category: "Combos",
      image:
        "smash.jpg",
    },
    {
      id: 7,
      name: "Cheddar Blast Combo",
      price: 21.75,
      category: "Combos",
      image:
        "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600",
    },
    {
      id: 8,
      name: "Mega Family Combo",
      price: 34.9,
      category: "Combos",
      image:
        "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600",
    },
    /* ===== BEBIDAS ===== */

    {
      id: 9,
      name: "Coca-Cola Lata",
      price: 5.0,
      category: "Bebidas",
      image:
        "coca em lata.jpg",
    },
    {
      id: 10,
      name: "Guaraná Antarctica",
      price: 4.5,
      category: "Bebidas",
      image:
        "guanara lata.jpg",
    },
    {
      id: 11,
      name: "Fanta Laranja",
      price: 4.5,
      category: "Bebidas",
      image:
        "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=600",
    },
    {
      id: 12,
      name: "Heineken",
      price: 12,
      category: "Bebidas",
      image:
        "heineken.jpg",
    },
    {
      id: 13,
      name: "Café",
      price: 4.5,
      category: "Bebidas",
      image:
        "cafe1.png",
    },

    /* ===== PETISCOS ===== */
    {
      id: 14,
      name: "Petisco de Camarão",
      price: 70,
      category: "Petiscos",
      image:
        "camarão.png",
    },
    {
      id: 15,
      name: "Batata Frita",
      price: 30,
      category: "Petiscos",
      image:
        "batata frita.png",
    },
    {
      id: 16,
      name: "Carne do Sol",
      price: 70,
      category: "Petiscos",
      image:
        "carne do sol.png",
    },

  ];

  const comboPromos = burgers.filter(item => item.category === "Combos");

  const slides = [
    ...comboPromos,
    ...burgers.filter(b => b.category === "Bebidas"),
    ...burgers.filter(b => b.category === "Petiscos"),
  ];
  /* CARROSEL DE IMAGENS */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => prev === slides.length - 1 ? 0 : prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  /* =========================
     FILTROS
  ========================= */
  const filteredBurgers = burgers.filter((burger) => {
    const matchCategory =
      activeCategory === "All" ||
      burger.category === activeCategory;

    const matchSearch = burger.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  /* =========================
     ADD CARRINHO
  ========================= */
  function addToCart(product) {
    setCart((prev) => {
      const itemExist = prev.find(
        (p) => p.id === product.id
      );

      if (itemExist) {
        return prev.map((p) =>
          p.id === product.id
            ? { ...p, qty: p.qty + 1 }
            : p
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  }

  /* =========================
     REMOVER
  ========================= */
  function removeFromCart(id) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }
  const orderType = cart
    .map((item) => item.name)
    .join(", ");


  /* =========================
     TOTAIS
  ========================= */
  const totalItems = cart.reduce(
    (acc, item) => acc + item.qty,
    0
  );

  const totalPrice = cart
    .reduce(
      (acc, item) =>
        acc + item.price * item.qty,
      0
    )
    .toFixed(2);

  /* =========================
     CHECKOUT
  ========================= */
  function handleCheckout() {
    setOpenCheckout(true);
  }
  async function confirmOrder() {
    if (!clientName) {
      alert("Digite seu nome!");
      return;
    }

    if (!paymentMethod) {
      alert("Selecione a forma de pagamento!");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/pedidos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cliente: clientName,
          itens: orderType,
          pagamento: paymentMethod,
          total: parseFloat(totalPrice),
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao enviar pedido");
      }

      const data = await response.json();

      alert("Pedido confirmado e salvo no banco 🚀");

      console.log("Pedido salvo:", data);

      setCart([]);
      setClientName("");
      setPaymentMethod("");
      setOpenCheckout(false);
      setOpenCart(false);

    } catch (error) {
      console.error(error);
      alert("Erro ao conectar com o servidor");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f0f] to-black text-white font-sans">

      {/* HERO + PESQUISA */}
      {/* LOGO / TÍTULO */}
      {/* LOGO / TÍTULO */}
      {/* HERO COM CARROSSEL E H1 ESTILIZADO */}
      {/* HERO COM CARROSSEL DE COMBOS, BEBIDAS E PETISCOS */}
      <div className="relative w-full h-[300px] md:h-[400px] mt-10 overflow-hidden">
        {slides.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-700 ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover brightness-75 contrast-110"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <span className="bg-red-600 text-xs px-3 py-1 rounded-full w-fit mb-2 font-bold">
                {item.category === "Combos" ? "🔥 PROMOÇÃO" : item.category}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-white drop-shadow-lg">
                {item.name}
              </h3>
              <p className="text-yellow-400 font-bold text-lg md:text-xl">
                R$ {item.price.toFixed(2)}
              </p>
            </div>
          </div>
        ))}

        {/* H1 por cima do carrossel */}
        <div className="absolute top-1/4 left-6 z-20">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-widest
        bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400
        bg-clip-text text-transparent drop-shadow-[0_5px_15px_rgba(0,0,0,0.7)]">
            RM GOURMET
          </h1>
          <p className="text-sm md:text-lg text-white/80 mt-2 tracking-wider drop-shadow">
            BURGER HOUSE
          </p>
        </div>
      </div>

      {/* PESQUISA */}
      <div className="absolute top-6 right-6">

        <input
          type="text"
          placeholder="Pesquisar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
          bg-black/70 
          border border-zinc-700 
          px-4 py-2 
          rounded-full 
          text-sm 
          outline-none
        "
        />

      </div>


      {/* CATEGORIAS */}
      <div className="sticky top-0 bg-black/70 py-4 z-40 backdrop-blur">
        <div className="flex gap-3 px-6 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() =>
                setActiveCategory(cat)
              }
              className={`px-6 py-2 rounded-full text-sm font-semibold transition ${activeCategory === cat
                ? "bg-red-600"
                : "bg-zinc-800"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* GRID PRODUTOS */}
      <div className="px-6 py-10 grid grid-cols-2 gap-6">
        {filteredBurgers.map((burger) => (
          <div
            key={burger.id}
            className="bg-zinc-900 rounded-2xl overflow-hidden shadow hover:scale-105 transition"
          >
            <img
              src={burger.image}
              alt={burger.name}
              className="h-44 w-full object-cover"
            />

            <div className="p-4">
              <p className="text-red-500 font-bold">
                ${burger.price.toFixed(2)}
              </p>

              <h4 className="font-bold">
                {burger.name}
              </h4>

              <button
                onClick={() =>
                  addToCart(burger)
                }
                className="mt-3 w-full bg-yellow-400 text-black py-2 rounded-xl font-bold hover:scale-95 transition"
              >
                Adcione ao Carrinho
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* BOTÃO FLUTUANTE */}
      <div className="fixed bottom-8 right-6">
        <button
          onClick={() => setOpenCart(true)}
          className="bg-yellow-400 text-black px-6 py-4 rounded-full font-black relative shadow-lg"
        >
          🛒

          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-xs w-6 h-6 flex items-center justify-center rounded-full">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* CARRINHO */}
      {
        openCart && (
          <div className="fixed inset-0 bg-black/70 flex justify-end z-50">
            <div className="w-80 bg-zinc-900 h-full p-6 flex flex-col">

              <h2 className="text-xl font-bold mb-4">
                Carrinho
              </h2>

              {/* LISTA */}
              <div className="flex-1 overflow-y-auto space-y-4">
                {cart.length === 0 && (
                  <p className="text-zinc-400">
                    Carrinho vazio
                  </p>
                )}

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-zinc-800 p-3 rounded-xl"
                  >
                    {/* ESQUERDA */}
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover border border-zinc-700"
                      />

                      <div>
                        <p className="font-bold text-sm">
                          {item.name}
                        </p>

                        <p className="text-xs text-zinc-400">
                          ${item.price.toFixed(2)} x{" "}
                          {item.qty}
                        </p>
                      </div>
                    </div>

                    {/* CONTROLES */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className="bg-red-600 w-6 h-6 flex items-center justify-center rounded-full text-sm font-bold"
                      >
                        −
                      </button>

                      <span className="text-sm font-bold">
                        {item.qty}
                      </span>

                      <button
                        onClick={() =>
                          addToCart(item)
                        }
                        className="bg-green-500 w-6 h-6 flex items-center justify-center rounded-full text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* TOTAL */}
              <div className="border-t border-zinc-700 pt-4 mt-4">
                <p className="font-bold text-lg">
                  Total: ${totalPrice}
                </p>

                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className="mt-4 w-full bg-green-500 hover:bg-green-600 disabled:bg-zinc-700 text-black py-3 rounded-xl font-bold transition"
                >
                  Finalizar Compra
                </button>

                <button
                  onClick={() =>
                    setOpenCart(false)
                  }
                  className="mt-3 w-full bg-yellow-400 text-black py-2 rounded-xl font-bold"
                >
                  Fechar
                </button>
                {/* =========================
    CHECKOUT / PEDIDO
========================= */}

                {/* MODAL CHECKOUT */}
                {openCheckout && (
                  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

                    <div className="bg-zinc-900 p-6 rounded-2xl w-80 space-y-4">

                      <h2 className="text-xl font-bold">
                        Finalizar Pedido
                      </h2>

                      {/* NOME */}
                      <input
                        type="text"
                        placeholder="Digite seu nome"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-zinc-800 border border-zinc-700 outline-none"
                      />

                      {/* TIPO DO PEDIDO */}
                      <input
                        type="text"
                        value={orderType}
                        disabled
                        className="w-full px-4 py-2 rounded-lg bg-zinc-800 border border-zinc-700 outline-none text-zinc-400"
                      />

                      {/* FORMA DE PAGAMENTO */}
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-zinc-800 border border-zinc-700 outline-none"
                      >
                        <option value="">
                          Selecione a forma de pagamento
                        </option>
                        <option value="Dinheiro">
                          Dinheiro
                        </option>
                        <option value="Cartão">
                          Cartão
                        </option>
                        <option value="Pix">
                          Pix
                        </option>
                      </select>

                      {/* TOTAL */}
                      <p className="font-bold">
                        Total: ${totalPrice}
                      </p>

                      {/* BOTÕES */}
                      <button
                        onClick={confirmOrder}
                        className="w-full bg-green-500 py-3 rounded-xl font-bold text-black"
                      >
                        Confirmar Pedido
                      </button>

                      <button
                        onClick={() => setOpenCheckout(false)}
                        className="w-full bg-red-500 py-2 rounded-xl font-bold"
                      >
                        Cancelar
                      </button>

                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>

        )
      }

      {/* =========================
          REDES SOCIAIS
      ========================= */}
      <div className="fixed bottom-8 left-6 flex flex-col gap-3 z-50">

        {/* WHATSAPP */}
        <a
          href="https://wa.me/5599999999999"
          target="_blank"
          className="bg-green-500 w-14 h-14 flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
            alt="WhatsApp"
            className="w-7"
          />
        </a>

        {/* INSTAGRAM */}
        <a
          href="https://instagram.com/seuinstagram"
          target="_blank"
          className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 w-14 h-14 flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
            alt="Instagram"
            className="w-7"
          />
        </a>

      </div>
    </div >
  );
}
