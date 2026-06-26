import { useEffect, useState } from 'react'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div style={{ fontFamily: "'Lato', sans-serif" }}>

      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-yellow-400 text-2xl font-bold">
            La Bella Italia
          </span>
          <div className="flex gap-8">
            <a href="#inicio" className="text-white hover:text-yellow-400 transition">Inicio</a>
            <a href="#nosotros" className="text-white hover:text-yellow-400 transition">Nosotros</a>
            <a href="#menu" className="text-white hover:text-yellow-400 transition">Menú</a>
            <a href="#galeria" className="text-white hover:text-yellow-400 transition">Galería</a>
            <a href="#contacto" className="text-white hover:text-yellow-400 transition">Contacto</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="inicio"
        className="h-screen flex flex-col items-center justify-center text-center px-4 relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10">
          <p className="text-yellow-400 uppercase tracking-widest mb-3">Bienvenido a</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-6xl font-bold text-white mb-4">
            La Bella Italia
          </h1>
          <p className="text-gray-300 text-xl mb-8">Auténtica cocina italiana en el corazón de la ciudad</p>
          <a href="#menu" className="bg-yellow-400 text-black font-bold px-10 py-4 rounded-full text-lg hover:bg-yellow-300 transition">
            Ver Menú
          </a>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="bg-white py-24 px-6 text-center">
        <p className="text-yellow-500 uppercase tracking-widest mb-2">Nuestra Historia</p>
        <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold mb-6">
          Tradición desde 1995
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
          Desde 1995, La Bella Italia ha traído los sabores auténticos de Roma a tu mesa.
          Ingredientes frescos, recetas tradicionales y un ambiente acogedor para toda la familia.
        </p>
        <div className="flex justify-center gap-12 mt-12">
          {[
            { numero: '30+', label: 'Años de experiencia' },
            { numero: '50+', label: 'Platillos únicos' },
            { numero: '10k+', label: 'Clientes felices' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-4xl font-bold text-yellow-500">{item.numero}</p>
              <p className="text-gray-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="bg-gray-50 py-24 px-6">
        <div className="text-center mb-12">
          <p className="text-yellow-500 uppercase tracking-widest mb-2">Lo mejor de Italia</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold">Nuestro Menú</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { nombre: "Pizza Margherita", precio: "$12", desc: "Tomate, mozzarella y albahaca fresca" },
            { nombre: "Pasta Carbonara", precio: "$14", desc: "Pasta con huevo, queso pecorino y panceta" },
            { nombre: "Tiramisú", precio: "$7", desc: "Postre clásico italiano con café y mascarpone" },
            { nombre: "Lasaña Boloñesa", precio: "$15", desc: "Capas de pasta con carne y bechamel" },
            { nombre: "Risotto de Champiñones", precio: "$13", desc: "Arroz cremoso con champiñones y parmesano" },
            { nombre: "Bruschetta", precio: "$8", desc: "Pan tostado con tomate, ajo y aceite de oliva" },
          ].map((plato) => (
            <div key={plato.nombre} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-bold mb-2">{plato.nombre}</h3>
              <p className="text-gray-500 mb-4">{plato.desc}</p>
              <span className="text-yellow-500 font-bold text-lg">{plato.precio}</span>
            </div>
          ))}
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="bg-white py-24 px-6">
        <div className="text-center mb-12">
          <p className="text-yellow-500 uppercase tracking-widest mb-2">Momentos</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold">Nuestra Galería</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {[
            'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600',
            'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
            'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600',
            'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600',
            'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
          ].map((url, i) => (
            <img key={i} src={url} alt="galeria" className="rounded-2xl object-cover h-56 w-full hover:scale-105 transition duration-300" />
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-black text-white py-24 px-6 text-center">
        <p className="text-yellow-500 uppercase tracking-widest mb-2">Encuéntranos</p>
        <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold mb-6">Visítanos</h2>
        <p className="text-gray-400 mb-2">Calle Roma 123, Ciudad de México</p>
        <p className="text-gray-400 mb-8">Lunes a Domingo: 12pm - 11pm</p>
        <a
          href="https://wa.me/5212345678901"
          className="bg-green-500 text-white font-bold px-10 py-4 rounded-full text-lg hover:bg-green-400 transition"
        >
          Reservar por WhatsApp
        </a>
      </section>

    </div>
  )
}

export default App