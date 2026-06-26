function App() {
  return (
    <div className="font-sans">

      {/* HERO */}
      <section className="h-screen bg-black flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl font-bold text-yellow-400 mb-4">La Bella Italia</h1>
        <p className="text-white text-xl mb-8">Auténtica cocina italiana en el corazón de la ciudad</p>
        <a href="#menu" className="bg-yellow-400 text-black font-bold px-8 py-3 rounded-full text-lg hover:bg-yellow-300 transition">
          Ver Menú
        </a>
      </section>

      {/* ABOUT */}
      <section className="bg-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Nuestra Historia</h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Desde 1995, La Bella Italia ha traído los sabores auténticos de Roma a tu mesa.
          Ingredientes frescos, recetas tradicionales y un ambiente acogedor para toda la familia.
        </p>
      </section>

      {/* MENU */}
      <section id="menu" className="bg-gray-50 py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Nuestro Menú</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { nombre: "Pizza Margherita", precio: "$12", desc: "Tomate, mozzarella y albahaca fresca" },
            { nombre: "Pasta Carbonara", precio: "$14", desc: "Pasta con huevo, queso pecorino y panceta" },
            { nombre: "Tiramisú", precio: "$7", desc: "Postre clásico italiano con café y mascarpone" },
            { nombre: "Lasaña Boloñesa", precio: "$15", desc: "Capas de pasta con carne y bechamel" },
            { nombre: "Risotto de Champiñones", precio: "$13", desc: "Arroz cremoso con champiñones y parmesano" },
            { nombre: "Bruschetta", precio: "$8", desc: "Pan tostado con tomate, ajo y aceite de oliva" },
          ].map((plato) => (
            <div key={plato.nombre} className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-xl font-bold mb-2">{plato.nombre}</h3>
              <p className="text-gray-500 mb-4">{plato.desc}</p>
              <span className="text-yellow-500 font-bold text-lg">{plato.precio}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section className="bg-black text-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Visítanos</h2>
        <p className="text-gray-400 mb-2">Calle Roma 123, Ciudad de México</p>
        <p className="text-gray-400 mb-8">Lunes a Domingo: 12pm - 11pm</p>
        <a
          href="https://wa.me/5212345678901"
          className="bg-green-500 text-white font-bold px-8 py-3 rounded-full text-lg hover:bg-green-400 transition"
        >
          Reservar por WhatsApp
        </a>
      </section>

    </div>
  )
}

export default App