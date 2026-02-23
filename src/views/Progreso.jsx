import { AlertCircle, CheckCircle, Circle } from 'lucide-react';
import { useNotas } from '../context/NotasContext';
import AnimatedCounter from '../components/AnimatedCounter';
import { formatoNumero } from '../utils/formatters';

export default function Progreso() {
  const { asignaturas, estructuraAsignaturas, coloresAsignaturas, calcularNotaAcumulada, getSubelementosFaltantes } = useNotas();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
      {asignaturas.map((asignatura, idx) => {
        const notaAcumulada = calcularNotaAcumulada(asignatura);
        const faltantes = getSubelementosFaltantes(asignatura);
        const totalSubs = Object.values(estructuraAsignaturas[asignatura]).reduce((s, cat) => s + Object.keys(cat.subelementos).length, 0);
        const completados = totalSubs - faltantes.length;
        const porcentaje = totalSubs > 0 ? (completados / totalSubs) * 100 : 0;
        const color = coloresAsignaturas[asignatura] || '#2563eb';
        return (
          <div key={asignatura} className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover animate-fadeInScale" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-5 h-5 rounded-full shadow-neon-tech" style={{ backgroundColor: color }}></div>
              <h3 className="text-2xl font-bold text-gray-800">{asignatura}</h3>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 mb-6 border-2 border-blue-100 shadow-inner">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700">Nota actual</span>
                <span className={`text-4xl font-black ${notaAcumulada >= 5 ? 'text-green-600' : notaAcumulada > 0 ? 'text-red-600' : 'text-gray-400'}`}>
                  {notaAcumulada > 0 ? <AnimatedCounter value={notaAcumulada} decimals={2} /> : '—'}
                </span>
              </div>
              <p className="text-xs text-gray-600">Con {completados}/{totalSubs} evaluaciones completadas</p>
            </div>
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold text-gray-700">Progreso</span>
                <span className="font-bold text-blue-600">{porcentaje.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
                <div className="h-4 rounded-full transition-all duration-1000 shadow-neon-tech" style={{ width: `${porcentaje}%`, background: `linear-gradient(90deg, ${color}, ${color}dd)` }}></div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                Evaluaciones Pendientes ({faltantes.length})
              </h4>
              {faltantes.length === 0 ? (
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-sm font-semibold text-green-700">¡Todas las evaluaciones completadas!</span>
                </div>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {faltantes.map((item, i) => (
                    <div key={i} className="glass-dark-tech rounded-xl p-3 border border-orange-200 hover:border-orange-400 transition-all">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-2">
                          <Circle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-semibold text-gray-800">{item.subelemento}</p>
                            <p className="text-xs text-gray-600">{item.categoria}</p>
                          </div>
                        </div>
                        <span className="text-xs px-2 py-1 bg-orange-200 text-orange-700 rounded-lg font-bold">
                          {formatoNumero((item.peso * 100).toFixed(1))}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
