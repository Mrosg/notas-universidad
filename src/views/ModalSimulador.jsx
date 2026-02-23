import { Calculator } from 'lucide-react';
import { useNotas } from '../context/NotasContext';
import { formatoNumero } from '../utils/formatters';

export default function ModalSimulador() {
  const {
    asignaturas, simulacion, setSimulacion,
    handleAsignaturaChange, handleCategoriaChange,
    categoriasSimulacion, subelementosSimulacion,
    notaActualSimulacion, notaConSimulacion, diferenciaSimulacion,
    setMostrarModalSimulador
  } = useNotas();

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="glass-tech rounded-3xl shadow-2xl max-w-2xl w-full p-8 border-2 border-white/30 animate-fadeInScale">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-blue-600" />
            Simulador de notas
          </h2>
          <button onClick={() => setMostrarModalSimulador(false)} className="text-gray-400 hover:text-gray-600 button-hover text-2xl">✕</button>
        </div>

        {asignaturas.length === 0 ? (
          <p className="text-center text-gray-500 py-8">Añade asignaturas en Ajustes primero</p>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Asignatura</label>
              <select value={simulacion.asignatura} onChange={(e) => handleAsignaturaChange(e.target.value, 'simulacion')} className="w-full px-4 py-3 glass-tech rounded-xl border-2 border-white/30 font-semibold focus:border-blue-400 transition-all">
                {asignaturas.map(asig => <option key={asig} value={asig}>{asig}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Categoría</label>
              <select value={simulacion.categoria} onChange={(e) => handleCategoriaChange(e.target.value, 'simulacion')} className="w-full px-4 py-3 glass-tech rounded-xl border-2 border-white/30 font-semibold focus:border-blue-400 transition-all">
                {categoriasSimulacion.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Evaluación (solo pendientes)</label>
              {subelementosSimulacion.length === 0 ? (
                <div className="glass-dark-tech rounded-xl p-4 border-2 border-orange-300">
                  <p className="text-sm text-orange-700 font-semibold">⚠️ No hay evaluaciones pendientes en esta categoría</p>
                </div>
              ) : (
                <select value={simulacion.subelemento} onChange={(e) => setSimulacion({ ...simulacion, subelemento: e.target.value })} className="w-full px-4 py-3 glass-tech rounded-xl border-2 border-white/30 font-semibold focus:border-blue-400 transition-all">
                  {subelementosSimulacion.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                </select>
              )}
            </div>

            {subelementosSimulacion.length > 0 && (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nota a simular (0–10)</label>
                  <input type="range" min="0" max="10" step="0.1" value={simulacion.notaSimulada} onChange={(e) => setSimulacion({ ...simulacion, notaSimulada: parseFloat(e.target.value) })} className="w-full" />
                  <div className="flex justify-between mt-3">
                    <span className="text-4xl font-black text-blue-600">{formatoNumero(simulacion.notaSimulada.toFixed(2))}</span>
                    <input type="number" min="0" max="10" step="0.01" value={simulacion.notaSimulada} onChange={(e) => setSimulacion({ ...simulacion, notaSimulada: parseFloat(e.target.value) || 0 })} className="w-32 px-4 py-2 glass-tech rounded-xl border-2 border-white/30 text-center font-bold focus:border-blue-400 transition-all" />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 mt-6 border-2 border-blue-200">
                  <h3 className="font-bold text-xl mb-4 text-gray-800">Resultado de la simulación</h3>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="glass-tech rounded-xl p-4 text-center border-2 border-white/50">
                      <p className="text-xs text-gray-600 mb-1 font-semibold">Nota actual</p>
                      <p className={`text-3xl font-black ${notaActualSimulacion >= 5 ? 'text-green-600' : 'text-red-600'}`}>{formatoNumero(notaActualSimulacion.toFixed(2))}</p>
                    </div>
                    <div className="glass-tech rounded-xl p-4 text-center border-2 border-white/50">
                      <p className="text-xs text-gray-600 mb-1 font-semibold">Diferencia</p>
                      <p className={`text-3xl font-black ${diferenciaSimulacion >= 0 ? 'text-green-600' : 'text-red-600'}`}>{diferenciaSimulacion >= 0 ? '+' : ''}{formatoNumero(diferenciaSimulacion.toFixed(2))}</p>
                    </div>
                    <div className="glass-tech rounded-xl p-4 text-center border-2 border-white/50">
                      <p className="text-xs text-gray-600 mb-1 font-semibold">Nota final</p>
                      <p className={`text-3xl font-black ${notaConSimulacion >= 5 ? 'text-green-600' : 'text-red-600'}`}>{formatoNumero(notaConSimulacion.toFixed(2))}</p>
                    </div>
                  </div>
                  {notaConSimulacion >= 5 && notaActualSimulacion < 5 && (
                    <div className="bg-green-100 border-2 border-green-300 rounded-xl p-4 text-center animate-fadeIn">
                      <p className="text-sm font-bold text-green-700">✓ ¡Con esta nota aprobarías la asignatura!</p>
                    </div>
                  )}
                  {notaConSimulacion < 5 && notaActualSimulacion >= 5 && (
                    <div className="bg-red-100 border-2 border-red-300 rounded-xl p-4 text-center animate-fadeIn">
                      <p className="text-sm font-bold text-red-700">⚠️ Cuidado: Con esta nota suspenderías</p>
                    </div>
                  )}
                </div>
              </>
            )}

            <button onClick={() => setMostrarModalSimulador(false)} className="w-full button-hover bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-xl font-bold shadow-neon-tech mt-4">Cerrar</button>
          </div>
        )}
      </div>
    </div>
  );
}
