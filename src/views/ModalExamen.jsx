import { Calendar } from 'lucide-react';
import { useNotas } from '../context/NotasContext';

export default function ModalExamen() {
  const { asignaturas, nuevoExamen, setNuevoExamen, agregarExamen, setMostrarModalExamen } = useNotas();

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="glass-tech rounded-3xl shadow-2xl max-w-md w-full p-8 border-2 border-white/30 animate-fadeInScale">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <Calendar className="w-8 h-8 text-blue-600" />
            Nuevo examen
          </h2>
          <button onClick={() => setMostrarModalExamen(false)} className="text-gray-400 hover:text-gray-600 button-hover text-2xl">✕</button>
        </div>
        <form onSubmit={agregarExamen} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Asignatura</label>
            <select value={nuevoExamen.asignatura} onChange={(e) => setNuevoExamen({ ...nuevoExamen, asignatura: e.target.value })} className="w-full px-4 py-3 glass-tech rounded-xl border-2 border-white/30 font-semibold focus:border-blue-400 transition-all">
              {asignaturas.map(asig => <option key={asig} value={asig}>{asig}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Nombre del examen</label>
            <input type="text" value={nuevoExamen.nombre} onChange={(e) => setNuevoExamen({ ...nuevoExamen, nombre: e.target.value })} className="w-full px-4 py-3 glass-tech rounded-xl border-2 border-white/30 font-semibold focus:border-blue-400 transition-all" placeholder="Ej: Examen Final, Parcial 1..." required />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Fecha</label>
            <input type="date" value={nuevoExamen.fecha} onChange={(e) => setNuevoExamen({ ...nuevoExamen, fecha: e.target.value })} className="w-full px-4 py-3 glass-tech rounded-xl border-2 border-white/30 font-semibold focus:border-blue-400 transition-all" required />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Descripción (opcional)</label>
            <textarea value={nuevoExamen.descripcion} onChange={(e) => setNuevoExamen({ ...nuevoExamen, descripcion: e.target.value })} className="w-full px-4 py-3 glass-tech rounded-xl border-2 border-white/30 font-semibold focus:border-blue-400 transition-all" placeholder="Temas, capítulos..." rows="3" />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setMostrarModalExamen(false)} className="flex-1 glass-tech border-2 border-white/30 text-gray-700 py-3 rounded-xl font-bold hover:border-gray-400 transition-all">Cancelar</button>
            <button type="submit" className="flex-1 button-hover bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-xl font-bold shadow-neon-tech">Agregar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
