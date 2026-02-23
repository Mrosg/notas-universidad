import { TrendingUp } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useNotas } from '../context/NotasContext';
import CustomTooltip from '../components/CustomTooltip';
import { formatoFecha } from '../utils/formatters';

export default function Graficos() {
  const { datosGraficoAsignaturas, datosRadar, datosPromedioPorCategoria, datosEvolucionTemporal } = useNotas();

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Promedio por asignatura</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={datosGraficoAsignaturas}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="nombre" angle={-15} textAnchor="end" height={80} tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="promedio" fill="#2563eb" name="Promedio" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Vista polar de asignaturas</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={datosRadar}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="asignatura" tick={{ fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 10]} tick={{ fontSize: 11 }} />
              <Radar name="Nota" dataKey="nota" stroke="#0891b2" fill="#0891b2" fillOpacity={0.6} />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Promedio por tipo de evaluación</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={datosPromedioPorCategoria}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="categoria" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="promedio" fill="#3b82f6" name="Promedio" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 card-hover">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Evolución temporal</h2>
          {datosEvolucionTemporal.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={datosEvolucionTemporal}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="fecha" tickFormatter={formatoFecha} angle={-15} textAnchor="end" height={60} tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} labelFormatter={formatoFecha} />
                <Legend />
                <Line type="monotone" dataKey="calificacion" stroke="#0891b2" strokeWidth={3} name="Calificación" dot={{ r: 5, fill: '#0891b2' }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-16 text-gray-400">
              <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-sm">No hay suficientes datos</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
