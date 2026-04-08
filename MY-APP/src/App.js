import "./App.css";
import About from "./components/About";
import Contact from "./components/Contact";
import Courses from "./components/Courses";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Services from "./components/Services";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <section className="hero">
          <h1>Web Engineering Portal</h1>
          <p>Clean component-based React structure like your target layout.</p>
        </section>

        <section className="section-grid">
          <div className="panel">
            <Home />
          </div>
          <div className="panel">
            <About />
          </div>
          <div className="panel">
            <Services />
          </div>
          <div className="panel">
            <Contact />
          </div>
        </section>

        <Courses />
      </main>
    </div>
  );
}

export default App;
