"use client";
import Image from "next/image";

export default function ArfaKarim() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-100 via-white to-purple-100 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md rounded-b-2xl">
        <h1 className="text-2xl font-bold italic">🌸 Arfa Karim Tribute</h1>
        <div className="space-x-6">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="text-center py-16">
        <h2 className="text-4xl font-bold text-purple-700 mb-4">Remembering Arfa Karim</h2>
        <p className="text-lg max-w-xl mx-auto">
          A shining star of Pakistan — the youngest Microsoft Certified Professional,  
          who proved that passion and talent have no age.
        </p>

        <div className="mt-10 flex justify-center">
          <Image
            src="/arfa.jpg"
            alt="Arfa Karim"
            width={350}
            height={350}
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gradient-to-r from-yellow-50 via-white to-pink-50 text-center">
        <h2 className="text-3xl font-bold text-purple-700 mb-4">About Arfa Karim</h2>
        <p className="max-w-3xl mx-auto text-lg">
          Arfa Karim Randhawa (1995–2012) was a Pakistani computer prodigy who became  
          the world’s youngest Microsoft Certified Professional at the age of nine.  
          Her brilliance inspired millions of young minds to dream big and chase technology.
          <br /><br />
          Today, she remains a symbol of innovation, intelligence, and hope for youth worldwide.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 text-center">
        <h2 className="text-3xl font-bold text-purple-700 mb-4">Contact & Tribute</h2>
        <p className="text-lg mb-6">
          Share your thoughts and tributes to honor Arfa’s legacy of learning and innovation.
        </p>
        <div className="max-w-md mx-auto bg-white shadow-lg p-6 rounded-2xl">
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full border p-3 rounded-lg"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
            >
              Submit Tribute
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-t-2xl">
        © 2025 Tribute to Arfa Karim — A Symbol of Brilliance 🌸
      </footer>
    </main>
  );
}
