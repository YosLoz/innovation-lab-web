import { useState } from "react";
import "./App.css";

const VIEWS = {
  DASHBOARD: "dashboard",
  HTML: "html",
  CSS: "css",
  PYTHON: "python",
};

function App() {
  const [view, setView] = useState(VIEWS.DASHBOARD);

  const renderView = () => {
    switch (view) {
      case VIEWS.HTML:
        return <HtmlLab onBack={() => setView(VIEWS.DASHBOARD)} />;
      case VIEWS.CSS:
        return <CssLab onBack={() => setView(VIEWS.DASHBOARD)} />;
      case VIEWS.PYTHON:
        return <PythonLab onBack={() => setView(VIEWS.DASHBOARD)} />;
      default:
        return <Dashboard onSelect={setView} />;
    }
  };

  return (
    <div className="app-root">
      {renderView()}
    </div>
  );
}

function Dashboard({ onSelect }) {
  return (
    <main className="layout">
      <header className="header">
        <img
        src="/logo.png"
        alt="Logo"
        className="lab-logo"
        />

        <h1>Laboratorio de Innovación</h1>
        <p>
          Un espacio interactivo para que descubras la ingeniería en sistemas
          jugando con HTML, CSS y Python básico. Aquí el código no muerde, lo domas tú 😎.
        </p>
      </header>

      <section className="cards-grid">
        <article
          className="card"
          onClick={() => onSelect("html")}
        >
          <h2>HTML</h2>
          <p>
            Aprende a estructurar páginas web: títulos, párrafos, links, imágenes
            y más. Es el esqueleto de la web.
          </p>
          <button className="card-btn">Entrar a HTML</button>
        </article>

        <article
          className="card"
          onClick={() => onSelect("css")}
        >
          <h2>CSS</h2>
          <p>
            Dale estilo a tus páginas: colores, tamaños, layouts. Aquí todo se
            vuelve bonito (o caótico, según tu mood).
          </p>
          <button className="card-btn">Entrar a CSS</button>
        </article>

        <article
          className="card"
          onClick={() => onSelect("python")}
        >
          <h2>Python</h2>
          <p>
            Lógica básica de programación: variables, condiciones, ciclos. El
            primer paso para pensar como dev.
          </p>
          <button className="card-btn">Entrar a Python</button>
        </article>
      </section>
    </main>
  );
}

function HtmlLab({ onBack }) {
  return (
    <main className="lab">
      <header className="lab-header">
        <button className="back-btn" onClick={onBack}>
          ← Volver al dashboard
        </button>
        <h1>Laboratorio HTML</h1>
        <p>
          Aquí vas a jugar con etiquetas, estructura y contenido de una página web.
        </p>
      </header>
      <section className="lab-content">
        <p>Próximamente: retos interactivos de HTML 👀</p>
      </section>
    </main>
  );
}

function CssLab({ onBack }) {
  return (
    <main className="lab">
      <header className="lab-header">
        <button className="back-btn" onClick={onBack}>
          ← Volver al dashboard
        </button>
        <h1>Laboratorio CSS</h1>
        <p>
          Aquí vas a controlar colores, tamaños, fuentes y layouts.
        </p>
      </header>
      <section className="lab-content">
        <p>Próximamente: retos de estilos, diseño y responsive 🌈</p>
      </section>
    </main>
  );
}

function PythonLab({ onBack }) {
  return (
    <main className="lab">
      <header className="lab-header">
        <button className="back-btn" onClick={onBack}>
          ← Volver al dashboard
        </button>
        <h1>Laboratorio Python</h1>
        <p>
          Aquí vas a trabajar con lógica: variables, condiciones, ciclos y funciones.
        </p>
      </header>
      <section className="lab-content">
        <p>Próximamente: mini-intérprete y retos de lógica 🧠</p>
      </section>
    </main>
  );
}

export default App;
