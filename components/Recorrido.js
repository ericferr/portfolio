'use client';

import { useEffect, useState } from 'react';
import { sistemas, textos } from '@/lib/sistemas';

// Recorrido por los sistemas: barra fija arriba con un botón por sistema y un botón de inicio;
// debajo, la demo incrustada o la ficha del sistema si todavía no tiene demo.
export default function Recorrido({ lang = 'es' }) {
  const t = textos[lang];
  const [id, setId] = useState(sistemas[0].id);

  // El sistema activo queda en el hash (#gestor-documental) para poder compartir el enlace.
  useEffect(() => {
    const desdeHash = () => {
      const h = window.location.hash.slice(1);
      if (sistemas.some((s) => s.id === h)) setId(h);
    };
    desdeHash();
    window.addEventListener('hashchange', desdeHash);
    return () => window.removeEventListener('hashchange', desdeHash);
  }, []);

  const elegir = (nuevo) => {
    setId(nuevo);
    window.history.replaceState(null, '', `#${nuevo}`);
  };

  const i = sistemas.findIndex((s) => s.id === id);
  const s = sistemas[i];
  const d = s[lang];
  const ir = (delta) => elegir(sistemas[(i + delta + sistemas.length) % sistemas.length].id);

  return (
    <div className="recorrido">
      <header className="recorrido-barra">
        <a className="recorrido-inicio" href={`/${lang}`}>
          ← {t.inicio}
        </a>
        <nav className="recorrido-tabs" aria-label={t.titulo}>
          {sistemas.map((x) => (
            <button
              key={x.id}
              type="button"
              className={x.id === id ? 'recorrido-tab activo' : 'recorrido-tab'}
              onClick={() => elegir(x.id)}
              aria-current={x.id === id ? 'page' : undefined}
            >
              {x[lang].nombre}
              {x.estado === 'prep' && <span className="recorrido-punto" title={t.prep} aria-label={t.prep}></span>}
            </button>
          ))}
        </nav>
      </header>

      <div className="recorrido-cabecera">
        <div>
          <h1>{d.nombre}</h1>
          <p className="recorrido-tipo">{d.tipo}</p>
        </div>
        <div className="recorrido-acciones">
          <button type="button" className="boton" onClick={() => ir(-1)}>
            ← {t.anterior}
          </button>
          <button type="button" className="boton boton-primario" onClick={() => ir(1)}>
            {t.siguiente} →
          </button>
          {s.url && (
            <a className="boton" href={s.url} target="_blank" rel="noopener noreferrer">
              {t.abrir}
            </a>
          )}
        </div>
      </div>

      {s.ayuda && <p className="recorrido-ayuda">{s.ayuda[lang]}</p>}

      {s.url ? (
        <iframe key={s.id} className="recorrido-marco" src={s.url} title={d.nombre} loading="lazy" />
      ) : (
        <section className="recorrido-ficha">
          <span className="recorrido-etiqueta">{t.prep}</span>
          <p>{d.resumen}</p>
          <p className="recorrido-nota">{t.prepAviso}</p>
          {s.captura && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.captura} alt={d.nombre} className="recorrido-captura" />
          )}
        </section>
      )}

      <p className="recorrido-aviso">{t.aviso}</p>
    </div>
  );
}
