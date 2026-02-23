import { Award, CheckCircle, Edit3, BookOpen, Plus, Clock, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useNotas } from '../context/NotasContext';
import AnimatedCounter from '../components/AnimatedCounter';
import CustomTooltip from '../components/CustomTooltip';
import { formatoNumero, formatoFecha } from '../utils/formatters';

export default function Dashboard() {
  const {
    notas, asignaturas, estructuraAsignaturas, coloresAsignaturas,
    nuevaNota, setNuevaNota, estadisticas, promedioGeneral,
    proximosExamenes, datosGraficoAsignaturas,
    categoriasDisponibles, subelementosDisponibles,
    agregarNota, eliminarExamen, handleAsignaturaChange, handleCategoriaChange,
    getInfoPesos, calcularNotaAcumulada, getSubelementosFaltantes,
    setVistaActual, setMostrarModalExamen
  } = useNotas();

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Promedio', value: promedioGeneral, icon: Award, color: 'from-blue-600 to-blue-700', decimals: 2 },
          { label: 'Aprobadas', value: estadisticas.aprobadas, icon: CheckCircle, color: 'from-green-600 to-green-700', decimals: 0 },
          { label: 'Suspensas', value: estadisticas.suspensas, icon: Edit3, color: 'from-red-600 to-red-700', decimals: 0 },
          { label: 'Total', value: estadisticas.totalNotas, icon: BookOpen, color: 'from-cyan-600 to-cyan-700', decimals: 0 }
        ].map((stat, index) => (
          <div key={stat.label} className={`bg-gradient-to-br ${stat.color} rounded-2xl shadow-neon-tech p-6 text-white card-hover animate-fadeInScale`} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-xs font-medium mb-1">{stat.label}</p>
                <p className="text-4xl font-bold"><AnimatedCounter value={stat.value} decimals={stat.decimals} /></p>
              </div>
              <stat.icon className="w-12 h-12 opacity-30 animate-float" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Columna izquierda */}
        <div className="space-y-4">
          {/* Formulario nueva nota */}
          <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover animate-slideInLeft">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Plus className="w-6 h-6 text-blue-600" />
              Nueva nota
            </h3>
            {asignaturas.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-6">
                Añade asignaturas en <button onClick={() => setVistaActual('ajustes')} className="text-blue-600 font-bold underline">Ajustes</button>
              </p>
            ) : (
              <form onSubmit={agregarNota} className="space-y-3">
                <select value={nuevaNota.asignatura} onChange={(e) => handleAsignaturaChange(e.target.value)} className="w-full px-4 py-2 glass-tech rounded-xl border-2 border-white/30 font-medium text-sm focus:border-blue-400 transition-all">
                  {asignaturas.map(asig => <option key={asig} value={asig}>{asig}</option>)}
                </select>
                <select value={nuevaNota.categoria} onChange={(e) => handleCategoriaChange(e.target.value)} className="w-full px-4 py-2 glass-tech rounded-xl border-2 border-white/30 font-medium text-sm focus:border-blue-400 transition-all">
                  {categoriasDisponibles.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                <select value={nuevaNota.subelemento} onChange={(e) => setNuevaNota({ ...nuevaNota, subelemento: e.target.value })} className="w-full px-4 py-2 glass-tech rounded-xl border-2 border-white/30 font-medium text-sm focus:border-blue-400 transition-all">
                  {subelementosDisponibles.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                </select>
                {getInfoPesos() && <p className="text-xs text-blue-600 font-semibold text-center">{getInfoPesos()} del total</p>}
                <input type="number" min="0" max="10" step="0.01" value={nuevaNota.calificacion} onChange={(e) => setNuevaNota({ ...nuevaNota, calificacion: e.target.value })} className="w-full px-4 py-3 glass-tech rounded-xl border-2 border-white/30 text-2xl font-bold text-center focus:border-blue-400 transition-all" placeholder="Nota (0–10)" required />
                <input type="date" value={nuevaNota.fecha} onChange={(e) => setNuevaNota({ ...nuevaNota, fecha: e.target.value })} className="w-full px-4 py-2 glass-tech rounded-xl border-2 border-white/30 text-sm focus:border-blue-400 transition-all" />
                <button type="submit" className="w-full button-hover bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-xl font-bold shadow-neon-tech">
                  <Plus className="inline w-4 h-4 mr-2" />Agregar nota
                </button>
              </form>
            )}
          </div>

          {/* Próximos exámenes */}
          <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover animate-slideInLeft" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Clock className="w-6 h-6 text-blue-600" />
                Próximos exámenes
              </h3>
              <button onClick={() => setMostrarModalExamen(true)} className="text-blue-600 hover:text-blue-700 button-hover"><Plus className="w-6 h-6" /></button>
            </div>
            {proximosExamenes.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-6">No hay exámenes programados</p>
            ) : (
              <div className="space-y-2">
                {proximosExamenes.map(ex => (
                  <div key={ex.id} className="glass-dark-tech rounded-xl p-3 border border-white/20">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-gray-800">{ex.nombre}</p>
                        <p className="text-xs text-gray-600">{ex.asignatura}</p>
                        <p className="text-xs text-blue-600 font-medium mt-1">{formatoFecha(ex.fecha)}</p>
                      </div>
                      <button onClick={() => eliminarExamen(ex.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Columna central */}
        <div className="lg:col-span-2 space-y-4">
          {/* Nota acumulada por asignatura */}
          <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover animate-slideInRight">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Nota actual por asignatura</h3>
            {asignaturas.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-6">No hay asignaturas configuradas</p>
            ) : (
              <div className="space-y-4">
                {asignaturas.map((asig, idx) => {
                  const notaAcumulada = calcularNotaAcumulada(asig);
                  const faltantes = getSubelementosFaltantes(asig);
                  const totalSubs = Object.values(estructuraAsignaturas[asig]).reduce((s, cat) => s + Object.keys(cat.subelementos).length, 0);
                  const completados = totalSubs - faltantes.length;
                  const porcentaje = totalSubs > 0 ? (completados / totalSubs) * 100 : 0;
                  const color = coloresAsignaturas[asig] || '#2563eb';
                  return (
                    <div key={asig} className="animate-fadeIn" style={{ animationDelay: `${idx * 0.1}s` }}>
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full shadow-neon-tech" style={{ backgroundColor: color }}></div>
                          <span className="font-semibold text-sm text-gray-700">{asig}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs px-2 py-1 glass-tech rounded-lg border border-white/30">{completados}/{totalSubs}</span>
                          <span className={`font-bold text-xl px-3 py-1 rounded-xl ${notaAcumulada >= 5 ? 'bg-green-100 text-green-700' : notaAcumulada > 0 ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-400'}`}>
                            {notaAcumulada > 0 ? formatoNumero(notaAcumulada.toFixed(2)) : '—'}
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
                        <div className="h-3 rounded-full transition-all duration-1000 shadow-neon-tech" style={{ width: `${porcentaje}%`, background: `linear-gradient(90deg, ${color}, ${color}dd)` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Gráfico de barras */}
          <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover animate-slideInRight" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Comparativa de asignaturas</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={datosGraficoAsignaturas}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="nombre" angle={-15} textAnchor="end" height={80} tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="promedio" fill="#2563eb" name="Nota acumulada" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Últimas notas */}
          <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover animate-slideInRight" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Últimas notas</h3>
            {notas.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-6">No hay notas registradas</p>
            ) : (
              <div className="space-y-2">
                {[...notas].reverse().slice(0, 5).map((nota, idx) => (
                  <div key={nota.id} className="flex justify-between items-center p-3 glass-dark-tech rounded-xl border border-white/20 hover:border-blue-300 transition-all animate-fadeIn" style={{ animationDelay: `${idx * 0.05}s` }}>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">{nota.asignatura}</p>
                      <p className="text-xs text-gray-600">{nota.subelemento}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-sm font-bold ${parseFloat(nota.calificacion) >= 5 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {formatoNumero(parseFloat(nota.calificacion).toFixed(2))}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
