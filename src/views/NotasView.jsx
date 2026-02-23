import { BookOpen, Trash2 } from 'lucide-react';
import { useNotas } from '../context/NotasContext';
import { formatoNumero, formatoFecha } from '../utils/formatters';

export default function NotasView() {
  const { notas, estructuraAsignaturas, coloresAsignaturas, eliminarNota } = useNotas();

  return (
    <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 animate-fadeIn">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Todas las notas ({notas.length})</h2>
      {notas.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <BookOpen className="w-20 h-20 mx-auto mb-4 opacity-30" />
          <p className="text-lg font-medium">No hay notas registradas</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[600px] overflow-y-auto">
          {[...notas].reverse().map((nota, idx) => {
            const estructura = estructuraAsignaturas[nota.asignatura];
            const pesoCategoria = estructura?.[nota.categoria]?.peso || 0;
            const pesoSub = estructura?.[nota.categoria]?.subelementos?.[nota.subelemento] || 0;
            const pesoTotal = pesoCategoria * pesoSub * 100;
            const color = coloresAsignaturas[nota.asignatura] || '#2563eb';
            return (
              <div key={nota.id} className="glass-dark-tech rounded-xl p-4 border-2 border-white/20 hover:border-blue-300 transition-all card-hover animate-fadeIn" style={{ animationDelay: `${idx * 0.03}s` }}>
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-14 rounded-full shadow-neon-tech" style={{ backgroundColor: color }}></div>
                      <div>
                        <p className="font-bold text-sm text-gray-900">{nota.asignatura}</p>
                        <p className="text-xs text-gray-600">{nota.categoria} → {nota.subelemento}</p>
                        <p className="text-xs text-gray-400">{formatoFecha(nota.fecha)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className={`px-4 py-2 rounded-xl text-xl font-black shadow-lg ${parseFloat(nota.calificacion) >= 5 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {formatoNumero(parseFloat(nota.calificacion).toFixed(2))}
                      </span>
                      {pesoTotal > 0 && <p className="text-xs text-gray-500 mt-2 font-semibold">{formatoNumero(pesoTotal.toFixed(1))}% del total</p>}
                    </div>
                    <button onClick={() => eliminarNota(nota.id)} className="text-red-400 hover:text-red-600 button-hover"><Trash2 className="w-5 h-5" /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
