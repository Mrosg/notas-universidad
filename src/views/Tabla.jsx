import { Table } from 'lucide-react';
import { useNotas } from '../context/NotasContext';
import { formatoNumero } from '../utils/formatters';

export default function Tabla() {
  const { asignaturas, estructuraAsignaturas, coloresAsignaturas, calcularNotaAcumulada, obtenerNotaPorElemento } = useNotas();

  return (
    <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 animate-fadeIn">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Table className="w-8 h-8 text-blue-600" />
        Tabla completa de evaluaciones
      </h2>
      <div className="space-y-6">
        {asignaturas.map((asignatura, idx) => {
          const estructura = estructuraAsignaturas[asignatura];
          const color = coloresAsignaturas[asignatura] || '#2563eb';
          return (
            <div key={asignatura} className="border-2 border-gray-200 rounded-xl overflow-hidden animate-fadeInScale" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="p-4 text-white font-bold flex items-center justify-between" style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}>
                <span className="text-lg">{asignatura}</span>
                <span className="text-2xl">{formatoNumero(calcularNotaAcumulada(asignatura).toFixed(2))}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Categoría</th>
                      <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Evaluación</th>
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Peso</th>
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Nota</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.keys(estructura).map(categoria => {
                      const info = estructura[categoria];
                      return Object.keys(info.subelementos).map(subelemento => {
                        const nota = obtenerNotaPorElemento(asignatura, categoria, subelemento);
                        const peso = info.peso * info.subelementos[subelemento];
                        return (
                          <tr key={`${categoria}-${subelemento}`} className="border-t border-gray-200 hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3 text-sm font-bold text-gray-900">{categoria}</td>
                            <td className="px-4 py-3 text-sm font-medium text-gray-800">{subelemento}</td>
                            <td className="px-4 py-3 text-center text-sm text-gray-600">{formatoNumero((peso * 100).toFixed(1))}%</td>
                            <td className="px-4 py-3 text-center">
                              {nota !== null ? (
                                <span className={`px-3 py-1 rounded-lg text-sm font-bold ${nota >= 5 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                  {formatoNumero(nota.toFixed(2))}
                                </span>
                              ) : (
                                <span className="text-gray-400 text-lg font-bold">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      });
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
