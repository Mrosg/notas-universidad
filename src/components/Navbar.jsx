import { Target, Table, CheckCircle, BarChart3, BookOpen, Calendar, Calculator, Settings } from 'lucide-react';
import { useNotas } from '../context/NotasContext';

export default function Navbar() {
  const { vistaActual, setVistaActual, setMostrarModalSimulador } = useNotas();

  return (
    <div className="flex gap-3 mb-8 flex-wrap animate-slideInLeft">
      {[
        { id: 'dashboard', icon: Target, label: 'Dashboard' },
        { id: 'tabla', icon: Table, label: 'Tabla completa' },
        { id: 'progreso', icon: CheckCircle, label: 'Progreso' },
        { id: 'graficos', icon: BarChart3, label: 'Gráficos' },
        { id: 'notas', icon: BookOpen, label: 'Notas' },
        { id: 'calendario', icon: Calendar, label: 'Calendario' },
      ].map((item, index) => (
        <button
          key={item.id}
          onClick={() => setVistaActual(item.id)}
          style={{ animationDelay: `${index * 0.1}s` }}
          className={`button-hover px-5 py-3 rounded-2xl font-bold transition-all text-sm shadow-lg border-2 ${
            vistaActual === item.id
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-transparent scale-110 shadow-neon-tech'
              : 'glass-tech border-white/30 text-gray-700 hover:border-blue-300'
          }`}
        >
          <item.icon className="inline w-4 h-4 mr-2" />
          {item.label}
        </button>
      ))}
      <button
        onClick={() => setMostrarModalSimulador(true)}
        className="button-hover glass-tech border-2 border-white/30 px-5 py-3 rounded-2xl font-bold transition-all text-sm text-gray-700 hover:border-cyan-300 shadow-lg"
      >
        <Calculator className="inline w-4 h-4 mr-2" />
        Simulador
      </button>
      <button
        onClick={() => setVistaActual('ajustes')}
        className={`button-hover px-5 py-3 rounded-2xl font-bold transition-all text-sm shadow-lg border-2 ${
          vistaActual === 'ajustes'
            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-transparent scale-110 shadow-neon-tech'
            : 'glass-tech border-white/30 text-gray-700 hover:border-blue-300'
        }`}
      >
        <Settings className="inline w-4 h-4 mr-2" />
        Ajustes
      </button>
    </div>
  );
}
