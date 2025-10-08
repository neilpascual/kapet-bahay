import { motion } from "framer-motion";
import { FaMapMarked, FaCoffee, FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

export default function App() {
  return (
    <div className="font-sans bg-gradient-to-b from-[#fdfaf6] to-[#f3ece5] text-[#2b211b] overflow-x-hidden">
      {/* Navbar */}
      <header className="fixed w-full top-0 left-0 z-50 bg-white/70 backdrop-blur-md border-b border-[#e8e1d9] shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
            <FaCoffee className="text-[#c7965c]" />
            Kape't<span className="text-[#c7965c]">Bahay</span>
          </h1>
          <nav className="hidden sm:flex space-x-6 text-sm font-medium">
            {["Home", "Menu", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-[#c7965c] transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 pt-32 md:pt-40 pb-20 gap-10"
      >
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-6"
        >
          <h2 className="text-5xl sm:text-6xl font-extrabold leading-tight">
            Coffee That
            <span className="block text-[#c7965c]">Energizes Moments.</span>
          </h2>
          <p className="text-lg text-[#5b4d4d] leading-relaxed max-w-md">
            Crafted from ethically sourced beans, roasted to perfection, and
            brewed with heart — experience the perfect cup at <strong>Kape't Bahay</strong>.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="bg-[#c7965c] hover:bg-[#b1814a] text-white px-8 py-3 rounded-full font-semibold shadow-md transition-colors"
          >
            Tara, Kape!
          </motion.button>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center"
        >
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900"
              alt="Coffee cup"
              className="w-80 md:w-[420px] rounded-3xl shadow-2xl"
            />
            <div className="absolute -z-10 inset-0 blur-3xl bg-[#c7965c]/30 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Menu Section */}
      <section
        id="menu"
        className="relative py-24 px-6 bg-white/60 backdrop-blur-sm border-t border-[#e8e1d9]"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-10">
            Our Signature Blends
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                name: "Espresso",
                price: "$3",
                desc: "Bold, rich, and unforgettable flavor.",
                img: "https://plus.unsplash.com/premium_photo-1675435644687-562e8042b9db?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
              {
                name: "Cappuccino",
                price: "$4",
                desc: "Smooth and balanced with creamy foam.",
                img: "https://images.unsplash.com/photo-1473923377535-0002805f57e8?q=80&w=1608&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
              {
                name: "Iced Latte",
                price: "$4.5",
                desc: "Cool, refreshing, and silky smooth.",
                img: "https://images.unsplash.com/photo-1578314675325-450f4ea07f4e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6 text-left">
                  <h4 className="text-xl font-semibold">{item.name}</h4>
                  <p className="text-[#c7965c] mt-1 font-medium">{item.price}</p>
                  <p className="text-[#5b4d4d] mt-2 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-24 gap-14"
      >
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <img
            src="https://images.unsplash.com/photo-1619860703338-9c70a1af6a63?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Barista making coffee"
            className="rounded-3xl shadow-2xl w-full"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-5"
        >
          <h3 className="text-3xl md:text-4xl font-bold">
            Crafted with <span className="text-[#c7965c]">Passion</span>
          </h3>
          <p className="text-lg text-[#5b4d4d] leading-relaxed">
            Every cup at BrewHaven is a story of craft, care, and connection.
            From sourcing to serving, we ensure every brew carries warmth and
            soul. Whether you're here for your morning boost or a cozy
            afternoon, you'll always feel at home.
          </p>
          <button className="bg-[#c7965c] hover:bg-[#b1814a] text-white px-6 py-3 rounded-full font-semibold shadow-md transition">
            Visit Us
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2b211b] text-[#f8f5f2] py-12 text-center">
        <h4 className="text-2xl font-semibold mb-3">Come Visit Us</h4>
        <p className="mb-2 text-[#d8ccc1]">
          123 Bean Street, Manila, Philippines
        </p>
        <p className="mb-6 text-[#d8ccc1]">Open Daily: 7AM - 9PM</p>
        <div className="flex justify-center space-x-6 text-xl">
          {[FaInstagram, FaFacebookF, FaTwitter].map((Icon, i) => (
            <Icon
              key={i}
              className="cursor-pointer hover:text-[#c7965c] transition-transform transform hover:scale-110"
            />
          ))}
        </div>
        <p className="mt-6 text-sm text-[#9b8f84]">
          © {new Date().getFullYear()} Kape't Bahay Coffee Co. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
