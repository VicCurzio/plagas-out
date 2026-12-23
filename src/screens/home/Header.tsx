import { useState } from 'react';

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className="site-header" onKeyDown={(e) => e.key === 'Escape' && cerrar()}>
      <div className="brand">
        <div className="brand-mark">P</div>
        <div className="brand-name">
          <span>
            Plagas<span className="text-orange">Out</span>
          </span>
          <span className="brand-sub">CONTROL URBANO</span>
        </div>
      </div>
      <nav id="menu-principal" aria-label="Principal" className={abierto ? 'is-open' : undefined}>
        <a href="#servicios" className="nav-link" onClick={cerrar}>
          Servicios
        </a>
        <a href="#especiales" className="nav-link" onClick={cerrar}>
          Especiales
        </a>
        <a href="#nosotros" className="nav-link" onClick={cerrar}>
          Nosotros
        </a>
      </nav>
      <a href="#contacto" className="btn btn-primary header-cta" onClick={cerrar}>
        Presupuesto
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-label="Menú"
        aria-expanded={abierto}
        aria-controls="menu-principal"
        onClick={() => setAbierto(!abierto)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d={abierto ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </header>
  );
}
