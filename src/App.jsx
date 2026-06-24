import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f6f4]">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <Footer />
      </main>
    </div>
  );
}

export default App;
