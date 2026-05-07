import React, { useState, useEffect } from 'react';

const App = () => {
  const [session, setSession] = useState(null);
  const [resultados, setResultados] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Estados para los filtros
  const [filtros, setFiltros] = useState({
    genero: 'todos',
    plataforma: 'todos',
    dificultad: 'todos'
  });

  useEffect(() => {
    if (window.pl) {
      const s = window.pl.create();
      fetch('/logica.pl')
        .then(res => res.text())
        .then(codigo => {
          s.consult(codigo, {
            success: () => {
              setSession(s);
              setIsLoaded(true);
            },
            error: (err) => console.error("Error en Prolog:", err)
          });
        });
    }
  }, []);

  const manejarCambio = (e) => {
    setFiltros({
      ...filtros,
      [e.target.name]: e.target.value
    });
  };

  const ejecutarConsulta = () => {
    if (!session) return;
    setResultados([]);

    // Convertimos 'todos' al comodín de Prolog '_'
    const g = filtros.genero === 'todos' ? '_' : filtros.genero;
    const p = filtros.plataforma === 'todos' ? '_' : filtros.plataforma;
    const d = filtros.dificultad === 'todos' ? '_' : filtros.dificultad;

  
    const query = `juego(J, caracteristicas(${g}, ${p}, ${d})).`;

    session.query(query, {
      success: () => {
        const recolectar = () => {
          session.answer({
            success: (answer) => {
              const nombre = answer.lookup("J").id;
              setResultados(prev => [...prev, nombre]);
              recolectar();
            },
            fail: () => console.log("Consulta finalizada.")
          });
        };
        recolectar();
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 font-sans">
      <div className="max-w-3xl mx-auto bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
        <h1 className="text-3xl font-black text-indigo-400 mb-2">GAMER ADVISOR PRO 🕹️</h1>
        <p className="text-slate-400 mb-8 font-medium">Sistema Experto basado en Lógica de Primer Orden</p>
        
        {!isLoaded ? (
          <div className="animate-pulse text-indigo-400">Iniciando motor Prolog...</div>
        ) : (
          <div className="space-y-6">
            {/* Panel de Filtros */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/50 p-6 rounded-xl border border-slate-700">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider font-bold text-slate-500">Género</label>
                <select name="genero" onChange={manejarCambio} className="bg-slate-800 border border-slate-600 p-2 rounded-lg outline-none focus:border-indigo-500 transition">
                  <option value="todos">Todos</option>
                  <option value="rpg">RPG</option>
                  <option value="shooter">Shooter</option>
                  <option value="metroidvania">Metroidvania</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider font-bold text-slate-500">Plataforma</label>
                <select name="plataforma" onChange={manejarCambio} className="bg-slate-800 border border-slate-600 p-2 rounded-lg outline-none focus:border-indigo-500 transition">
                  <option value="todos">Todas</option>
                  <option value="pc">PC</option>
                  <option value="xbox">Xbox</option>
                  <option value="multiplataforma">Multiplataforma</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider font-bold text-slate-500">Dificultad</label>
                <select name="dificultad" onChange={manejarCambio} className="bg-slate-800 border border-slate-600 p-2 rounded-lg outline-none focus:border-indigo-500 transition">
                  <option value="todos">Todas</option>
                  <option value="baja">Baja (Chill)</option>
                  <option value="media">Media</option>
                  <option value="alta">Alta (Hardcore)</option>
                </select>
              </div>
            </div>

            <button 
              onClick={ejecutarConsulta}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition duration-200 shadow-lg shadow-indigo-900/20"
            >
              BUSCAR RECOMENDACIONES
            </button>

            {/* Resultados */}
            <div className="mt-8">
              <h2 className="text-lg font-bold text-slate-300 mb-4 border-b border-slate-700 pb-2">Juegos Sugeridos</h2>
              <div className="grid grid-cols-1 gap-3">
                {resultados.length > 0 ? (
                  resultados.map((j, i) => (
                    <div key={i} className="flex justify-between items-center bg-slate-700/30 p-4 rounded-xl border border-slate-600 hover:bg-slate-700/50 transition">
                      <span className="text-indigo-100 font-bold text-lg capitalize">{j.replace(/_/g, ' ')}</span>
                      <span className="text-xs font-bold px-2 py-1 bg-indigo-900/50 text-indigo-300 rounded uppercase">Match</span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-slate-500 border-2 border-dashed border-slate-700 rounded-xl">
                    No se encontraron juegos con esos criterios exactos.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;