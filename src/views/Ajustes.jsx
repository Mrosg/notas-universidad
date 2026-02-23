import { useState, useRef } from 'react';
import { BookOpen, Settings, Download, Upload, Plus, Trash2, AlertCircle, ChevronDown, ChevronUp, Save, X } from 'lucide-react';
import { useNotas } from '../context/NotasContext';
import { COLORES_DISPONIBLES } from '../constants/colores';
import { formatoNumero } from '../utils/formatters';

export default function Ajustes() {
  const {
    asignaturas, estructuraAsignaturas, coloresAsignaturas, notas, examenes,
    agregarAsignatura, eliminarAsignatura, cambiarColorAsignatura,
    agregarCategoria, eliminarCategoria, renombrarCategoria, actualizarPesoCategoria,
    agregarSubelemento, eliminarSubelemento, renombrarSubelemento, actualizarPesoSubelemento,
    exportarDatos, importarDatos,
    sumaPesosCategoria, sumaPesosSubelementos
  } = useNotas();

  // ── Estado local (solo relevante para esta vista) ─────────────────────
  const [ajustesTab, setAjustesTab] = useState('asignaturas');
  const [ajustesAsignaturaSeleccionada, setAjustesAsignaturaSeleccionada] = useState('');
  const [nuevaAsignaturaInput, setNuevaAsignaturaInput] = useState('');
  const [nuevaCategoriaInput, setNuevaCategoriaInput] = useState('');
  const [mostrandoFormCategoria, setMostrandoFormCategoria] = useState(false);
  const [nuevoSubelementoInputs, setNuevoSubelementoInputs] = useState({});
  const [categoriasExpandidas, setCategoriasExpandidas] = useState({});
  const inputImportRef = useRef(null);

  const handleAgregarAsignatura = (e) => {
    e.preventDefault();
    const nombre = nuevaAsignaturaInput.trim();
    agregarAsignatura(nombre);
    setNuevaAsignaturaInput('');
    setAjustesAsignaturaSeleccionada(nombre);
  };

  const handleAgregarCategoria = (e) => {
    e.preventDefault();
    const nombre = nuevaCategoriaInput.trim();
    agregarCategoria(ajustesAsignaturaSeleccionada, nombre);
    setNuevaCategoriaInput('');
    setMostrandoFormCategoria(false);
    setCategoriasExpandidas(prev => ({ ...prev, [nombre]: true }));
  };

  const handleEliminarAsignatura = (asignatura) => {
    eliminarAsignatura(asignatura);
    if (ajustesAsignaturaSeleccionada === asignatura) {
      const restantes = asignaturas.filter(a => a !== asignatura);
      setAjustesAsignaturaSeleccionada(restantes[0] || '');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Tabs */}
      <div className="flex gap-3">
        {[
          { id: 'asignaturas', label: 'Mis asignaturas' },
          { id: 'evaluacion', label: 'Estructura de evaluación' },
          { id: 'datos', label: 'Mis datos' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setAjustesTab(tab.id)}
            className={`px-6 py-3 rounded-2xl font-bold text-sm border-2 transition-all ${
              ajustesTab === tab.id
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-transparent shadow-neon-tech'
                : 'glass-tech border-white/30 text-gray-700 hover:border-blue-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab: Mis asignaturas ──────────────────────────────────────── */}
      {ajustesTab === 'asignaturas' && (
        <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-blue-600" />
            Mis asignaturas
          </h2>
          <p className="text-sm text-gray-500 mb-6">Gestiona tus asignaturas y sus colores de identificación</p>

          {asignaturas.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <BookOpen className="w-16 h-16 mx-auto mb-3 opacity-30" />
              <p>Aún no tienes asignaturas. ¡Añade la primera!</p>
            </div>
          ) : (
            <div className="space-y-4 mb-6">
              {asignaturas.map(asignatura => {
                const color = coloresAsignaturas[asignatura] || '#2563eb';
                const notasCount = notas.filter(n => n.asignatura === asignatura).length;
                return (
                  <div key={asignatura} className="glass-dark-tech rounded-xl p-5 border border-white/20">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full shadow-neon-tech" style={{ backgroundColor: color }}></div>
                        <div>
                          <h3 className="font-bold text-gray-800">{asignatura}</h3>
                          <p className="text-xs text-gray-500">{notasCount} nota{notasCount !== 1 ? 's' : ''} registrada{notasCount !== 1 ? 's' : ''}</p>
                        </div>
                      </div>
                      <button onClick={() => handleEliminarAsignatura(asignatura)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-600 mb-2">Color de identificación</p>
                      <div className="grid grid-cols-10 gap-1.5">
                        {COLORES_DISPONIBLES.map(c => (
                          <button
                            key={c.valor}
                            onClick={() => cambiarColorAsignatura(asignatura, c.valor)}
                            className={`w-8 h-8 rounded-lg transition-all border-2 ${color === c.valor ? 'border-white shadow-neon-tech scale-110' : 'border-transparent hover:scale-105'}`}
                            style={{ backgroundColor: c.valor }}
                            title={c.nombre}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="border-t-2 border-gray-100 pt-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Plus className="w-5 h-5 text-blue-600" />
              Añadir nueva asignatura
            </h3>
            <form onSubmit={handleAgregarAsignatura} className="flex gap-3">
              <input
                type="text"
                value={nuevaAsignaturaInput}
                onChange={(e) => setNuevaAsignaturaInput(e.target.value)}
                placeholder="Nombre de la asignatura..."
                className="flex-1 px-4 py-3 glass-tech rounded-xl border-2 border-white/30 font-medium focus:border-blue-400 transition-all"
              />
              <button
                type="submit"
                disabled={!nuevaAsignaturaInput.trim()}
                className="button-hover bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl font-bold shadow-neon-tech disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="inline w-4 h-4 mr-1" />
                Añadir
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── Tab: Estructura de evaluación ────────────────────────────── */}
      {ajustesTab === 'evaluacion' && (
        <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <Settings className="w-7 h-7 text-blue-600" />
            Estructura de evaluación
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Configura los tipos de prácticas/evaluaciones y su peso (%) sobre la nota final por asignatura.
            Haz clic en el nombre para editarlo; pulsa Enter o haz clic fuera para confirmar.
          </p>

          {asignaturas.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <p>Añade asignaturas primero en la pestaña <button onClick={() => setAjustesTab('asignaturas')} className="text-blue-600 font-bold underline">Mis asignaturas</button></p>
            </div>
          ) : (
            <>
              {/* Selector de asignatura */}
              <div className="mb-6 flex flex-wrap gap-2">
                {asignaturas.map(asig => (
                  <button
                    key={asig}
                    onClick={() => setAjustesAsignaturaSeleccionada(asig)}
                    className={`px-4 py-2 rounded-xl font-semibold text-sm border-2 transition-all ${
                      ajustesAsignaturaSeleccionada === asig
                        ? 'text-white border-transparent shadow-neon-tech'
                        : 'glass-tech border-white/30 text-gray-700 hover:border-blue-300'
                    }`}
                    style={ajustesAsignaturaSeleccionada === asig ? { background: `linear-gradient(135deg, ${coloresAsignaturas[asig] || '#2563eb'}, ${coloresAsignaturas[asig] || '#2563eb'}cc)` } : {}}
                  >
                    {asig}
                  </button>
                ))}
              </div>

              {ajustesAsignaturaSeleccionada && estructuraAsignaturas[ajustesAsignaturaSeleccionada] && (
                <div>
                  {/* Aviso suma de pesos */}
                  {(() => {
                    const suma = sumaPesosCategoria(ajustesAsignaturaSeleccionada);
                    const ok = Math.abs(suma - 1) < 0.01;
                    return !ok && (
                      <div className="mb-4 p-3 bg-amber-50 border-2 border-amber-300 rounded-xl flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                        <p className="text-sm text-amber-700 font-semibold">
                          Los pesos suman {formatoNumero((suma * 100).toFixed(1))}% — deberían sumar 100%
                        </p>
                      </div>
                    );
                  })()}

                  {/* Lista de categorías */}
                  <div className="space-y-3">
                    {Object.entries(estructuraAsignaturas[ajustesAsignaturaSeleccionada]).map(([categoria, info]) => {
                      const expandida = categoriasExpandidas[categoria] !== false;
                      const sumaSubs = sumaPesosSubelementos(ajustesAsignaturaSeleccionada, categoria);
                      const subsOk = Math.abs(sumaSubs - 1) < 0.01;

                      return (
                        <div key={categoria} className="glass-dark-tech rounded-xl border border-white/20 overflow-hidden">
                          {/* Cabecera de categoría */}
                          <div className="flex items-center gap-3 p-4">
                            <button
                              onClick={() => setCategoriasExpandidas(prev => ({ ...prev, [categoria]: !expandida }))}
                              className="text-gray-500 hover:text-gray-700"
                            >
                              {expandida ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>

                            <input
                              key={`cat-name-${categoria}`}
                              defaultValue={categoria}
                              onBlur={(e) => {
                                if (e.target.value !== categoria) {
                                  renombrarCategoria(ajustesAsignaturaSeleccionada, categoria, e.target.value);
                                } else {
                                  e.target.value = categoria;
                                }
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') e.target.blur();
                                if (e.key === 'Escape') { e.target.value = categoria; e.target.blur(); }
                              }}
                              className="flex-1 px-3 py-1.5 bg-transparent border-b-2 border-dashed border-gray-300 focus:border-blue-400 font-bold text-gray-800 text-sm outline-none transition-all"
                              title="Haz clic para editar el nombre"
                            />

                            <div className="flex items-center gap-1">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                step="0.5"
                                value={parseFloat((info.peso * 100).toFixed(1))}
                                onChange={(e) => actualizarPesoCategoria(ajustesAsignaturaSeleccionada, categoria, e.target.value)}
                                className="w-20 px-2 py-1.5 glass-tech rounded-lg border-2 border-white/30 text-center font-bold text-sm focus:border-blue-400 transition-all"
                              />
                              <span className="text-sm font-bold text-gray-600">%</span>
                            </div>

                            <button
                              onClick={() => eliminarCategoria(ajustesAsignaturaSeleccionada, categoria)}
                              className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                              title="Eliminar categoría"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Subelementos (expandibles) */}
                          {expandida && (
                            <div className="px-4 pb-4">
                              {!subsOk && (
                                <div className="mb-2 p-2 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-1.5">
                                  <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                                  <p className="text-xs text-amber-600 font-semibold">
                                    Los pesos internos suman {formatoNumero((sumaSubs * 100).toFixed(1))}% (deben sumar 100%)
                                  </p>
                                </div>
                              )}

                              <div className="space-y-2 ml-6">
                                {Object.entries(info.subelementos).map(([sub, peso]) => (
                                  <div key={sub} className="flex items-center gap-3 p-2 bg-white/50 rounded-xl">
                                    <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0"></div>

                                    <input
                                      key={`sub-name-${categoria}-${sub}`}
                                      defaultValue={sub}
                                      onBlur={(e) => {
                                        if (e.target.value !== sub) {
                                          renombrarSubelemento(ajustesAsignaturaSeleccionada, categoria, sub, e.target.value);
                                        } else {
                                          e.target.value = sub;
                                        }
                                      }}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') e.target.blur();
                                        if (e.key === 'Escape') { e.target.value = sub; e.target.blur(); }
                                      }}
                                      className="flex-1 px-2 py-1 bg-transparent border-b border-dashed border-gray-300 focus:border-blue-400 text-sm text-gray-700 outline-none transition-all"
                                      title="Haz clic para editar"
                                    />

                                    <div className="flex items-center gap-1">
                                      <input
                                        type="number"
                                        min="0"
                                        max="100"
                                        step="0.5"
                                        value={parseFloat((peso * 100).toFixed(1))}
                                        onChange={(e) => actualizarPesoSubelemento(ajustesAsignaturaSeleccionada, categoria, sub, e.target.value)}
                                        className="w-16 px-2 py-1 glass-tech rounded-lg border border-white/30 text-center font-bold text-xs focus:border-blue-400 transition-all"
                                      />
                                      <span className="text-xs font-bold text-gray-500">%</span>
                                    </div>

                                    <button
                                      onClick={() => eliminarSubelemento(ajustesAsignaturaSeleccionada, categoria, sub)}
                                      className="p-1 text-red-400 hover:text-red-600 rounded-lg transition-all"
                                      title="Eliminar"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}

                                {/* Añadir subelemento */}
                                {nuevoSubelementoInputs[categoria] !== undefined ? (
                                  <form
                                    onSubmit={(e) => {
                                      e.preventDefault();
                                      agregarSubelemento(ajustesAsignaturaSeleccionada, categoria, nuevoSubelementoInputs[categoria]);
                                      setNuevoSubelementoInputs(prev => { const n = { ...prev }; delete n[categoria]; return n; });
                                    }}
                                    className="flex gap-2 mt-1"
                                  >
                                    <input
                                      type="text"
                                      autoFocus
                                      value={nuevoSubelementoInputs[categoria]}
                                      onChange={(e) => setNuevoSubelementoInputs(prev => ({ ...prev, [categoria]: e.target.value }))}
                                      placeholder="Nombre de la evaluación..."
                                      className="flex-1 px-3 py-1.5 glass-tech rounded-lg border-2 border-blue-300 text-sm font-medium focus:border-blue-500 outline-none"
                                    />
                                    <button type="submit" className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-all">
                                      <Save className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setNuevoSubelementoInputs(prev => { const n = { ...prev }; delete n[categoria]; return n; })}
                                      className="px-3 py-1.5 glass-tech rounded-lg text-sm text-gray-600 hover:text-gray-800 border border-gray-300 transition-all"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </form>
                                ) : (
                                  <button
                                    onClick={() => setNuevoSubelementoInputs(prev => ({ ...prev, [categoria]: '' }))}
                                    className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-semibold py-1 px-2 rounded-lg hover:bg-blue-50 transition-all"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                    Añadir subevaluación
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Añadir nueva categoría */}
                  <div className="mt-4">
                    {mostrandoFormCategoria ? (
                      <form onSubmit={handleAgregarCategoria} className="flex gap-3 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
                        <input
                          type="text"
                          autoFocus
                          value={nuevaCategoriaInput}
                          onChange={(e) => setNuevaCategoriaInput(e.target.value)}
                          placeholder="Nombre del tipo de evaluación (ej: Prácticas, Examen Final)..."
                          className="flex-1 px-4 py-2 glass-tech rounded-xl border-2 border-white/30 font-medium text-sm focus:border-blue-400 outline-none"
                        />
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all flex items-center gap-1">
                          <Save className="w-4 h-4" />Guardar
                        </button>
                        <button type="button" onClick={() => { setMostrandoFormCategoria(false); setNuevaCategoriaInput(''); }} className="px-4 py-2 glass-tech rounded-xl text-gray-600 border border-gray-300 text-sm hover:bg-gray-50 transition-all">
                          Cancelar
                        </button>
                      </form>
                    ) : (
                      <button
                        onClick={() => setMostrandoFormCategoria(true)}
                        className="button-hover w-full py-3 glass-tech border-2 border-dashed border-blue-300 rounded-xl text-blue-600 font-bold text-sm hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                      >
                        <Plus className="w-5 h-5" />
                        Añadir tipo de evaluación / práctica
                      </button>
                    )}
                  </div>

                  {/* Leyenda */}
                  <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <p className="text-xs text-gray-500 font-semibold mb-1">Cómo funciona el peso:</p>
                    <p className="text-xs text-gray-500">
                      Cada tipo de evaluación tiene un <strong>peso sobre la nota final</strong> (ej: Examen Final = 50%).
                      Dentro de cada tipo, cada subevaluación tiene un <strong>peso relativo</strong> (ej: Parte 1 = 60%, Parte 2 = 40%).
                      El peso real de cada subevaluación = peso del tipo × peso relativo.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ── Tab: Mis datos ────────────────────────────────────────────── */}
      {ajustesTab === 'datos' && (
        <div className="glass-tech rounded-2xl shadow-neon-tech p-6 border-2 border-white/30 space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Download className="w-7 h-7 text-blue-600" />
            Mis datos
          </h2>
          <p className="text-sm text-gray-500">
            Exporta todos tus datos a un fichero JSON para hacer una copia de seguridad o
            continuar desde otro dispositivo. Importa un fichero exportado anteriormente
            para restaurar tus notas, exámenes y estructura de asignaturas.
          </p>

          <div className="glass-dark-tech rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-bold text-gray-800 mb-1 flex items-center gap-2">
              <Download className="w-5 h-5 text-blue-600" />
              Exportar datos
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Descarga un fichero <code className="bg-gray-100 px-1 rounded text-xs">.json</code> con todas tus notas,
              exámenes, asignaturas y configuración.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-5">
              <span className="glass-tech px-3 py-1 rounded-lg border border-white/30">📝 {notas.length} nota{notas.length !== 1 ? 's' : ''}</span>
              <span className="glass-tech px-3 py-1 rounded-lg border border-white/30">📅 {examenes.length} examen{examenes.length !== 1 ? 'es' : ''}</span>
              <span className="glass-tech px-3 py-1 rounded-lg border border-white/30">📚 {asignaturas.length} asignatura{asignaturas.length !== 1 ? 's' : ''}</span>
            </div>
            <button
              onClick={exportarDatos}
              className="button-hover bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl font-bold shadow-neon-tech flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Descargar copia de seguridad
            </button>
          </div>

          <div className="glass-dark-tech rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-bold text-gray-800 mb-1 flex items-center gap-2">
              <Upload className="w-5 h-5 text-cyan-600" />
              Importar datos
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Carga un fichero exportado anteriormente. <strong className="text-orange-600">Esto reemplazará todos los datos actuales.</strong>
            </p>
            <input
              ref={inputImportRef}
              type="file"
              accept=".json,application/json"
              onChange={importarDatos}
              className="hidden"
            />
            <button
              onClick={() => inputImportRef.current?.click()}
              className="button-hover glass-tech border-2 border-cyan-400 text-cyan-700 px-6 py-3 rounded-xl font-bold hover:bg-cyan-50 transition-all flex items-center gap-2"
            >
              <Upload className="w-5 h-5" />
              Seleccionar fichero JSON
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
