import { Calendar, Plus, Trash2 } from 'lucide-react';
import { useNotas } from '../context/NotasContext';
import { formatoFecha } from '../utils/formatters';

export default function Calendario() {
  const { examenes, coloresAsignaturas, eliminarExamen, setMostrarModalExamen } = useNotas();

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Calendario de exámenes</h2>
          <button onClick={() => setMostrarModalExamen(true)} className="button-hover bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl font-bold shadow-neon-tech flex items-center gap-2">
            <Plus className="w-5 h-5" />Agregar examen
          </button>
        </div>
        {examenes.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Calendar className="w-20 h-20 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">No hay exámenes programados</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {examenes.sort((a, b) => new Date(a.fecha) - new Date(b.fecha)).map((ex, idx) => {
              const fechaExamen = new Date(ex.fecha);
              const hoy = new Date();
              const diasRestantes = Math.ceil((fechaExamen - hoy) / (1000 * 60 * 60 * 24));
              const esPasado = diasRestantes < 0;
              const color = coloresAsignaturas[ex.asignatura] || '#2563eb';
              return (
                <div key={ex.id} className={`rounded-2xl p-6 border-2 card-hover animate-fadeInScale ${esPasado ? 'glass-tech border-gray-200 opacity-60' : diasRestantes <= 7 ? 'bg-red-50 border-red-300 shadow-neon-tech' : 'glass-tech border-blue-200 shadow-lg'}`} style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="flex justify-between items-start mb-3">
                    <div className="w-3 h-16 rounded-full shadow-neon-tech" style={{ backgroundColor: color }}></div>
                    <button onClick={() => eliminarExamen(ex.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-5 h-5" /></button>
                  </div>
                  <h3 className="font-bold text-xl text-gray-800 mb-2">{ex.nombre}</h3>
                  <p className="text-sm text-gray-600 mb-3">{ex.asignatura}</p>
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-blue-600">{formatoFecha(ex.fecha)}</span>
                  </div>
                  {!esPasado && (
                    <p className={`text-sm font-bold mt-3 px-3 py-2 rounded-xl text-center ${diasRestantes <= 7 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                      {diasRestantes === 0 ? '¡Hoy!' : diasRestantes === 1 ? 'Mañana' : `En ${diasRestantes} días`}
                    </p>
                  )}
                  {esPasado && <p className="text-xs text-gray-400 mt-2">Finalizado</p>}
                  {ex.descripcion && <p className="text-xs text-gray-500 mt-3 italic">{ex.descripcion}</p>}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
