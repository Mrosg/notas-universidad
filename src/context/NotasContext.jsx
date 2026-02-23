import { createContext, useContext, useState, useEffect } from 'react';
import { COLORES_DISPONIBLES } from '../constants/colores';
import { formatoNumero } from '../utils/formatters';

const NotasContext = createContext(null);

export function NotasProvider({ children }) {

  // ── Estado: notas y exámenes ──────────────────────────────────────────
  const [notas, setNotas] = useState(() => {
    const saved = localStorage.getItem('nt-notas');
    return saved ? JSON.parse(saved) : [];
  });

  const [examenes, setExamenes] = useState(() => {
    const saved = localStorage.getItem('nt-examenes');
    return saved ? JSON.parse(saved) : [];
  });

  // ── Estado: estructura dinámica de asignaturas ────────────────────────
  const [estructuraAsignaturas, setEstructuraAsignaturas] = useState(() => {
    const saved = localStorage.getItem('nt-estructura');
    return saved ? JSON.parse(saved) : {};
  });

  const asignaturas = Object.keys(estructuraAsignaturas);

  // ── Estado: colores de asignaturas ────────────────────────────────────
  const [coloresAsignaturas, setColoresAsignaturas] = useState(() => {
    const saved = localStorage.getItem('nt-colores');
    return saved ? JSON.parse(saved) : {};
  });

  // ── Estado: formulario nueva nota ─────────────────────────────────────
  const [nuevaNota, setNuevaNota] = useState({
    asignatura: '',
    categoria: '',
    subelemento: '',
    calificacion: '',
    descripcion: '',
    fecha: new Date().toISOString().split('T')[0]
  });

  // ── Estado: formulario nuevo examen ──────────────────────────────────
  const [nuevoExamen, setNuevoExamen] = useState({ asignatura: '', nombre: '', fecha: '', descripcion: '' });

  // ── Estado: simulador ─────────────────────────────────────────────────
  const [simulacion, setSimulacion] = useState({ asignatura: '', categoria: '', subelemento: '', notaSimulada: 5 });

  // ── Estado: navegación y modales ─────────────────────────────────────
  const [vistaActual, setVistaActual] = useState('dashboard');
  const [mostrarModalSimulador, setMostrarModalSimulador] = useState(false);
  const [mostrarModalExamen, setMostrarModalExamen] = useState(false);

  // ── Persistencia en localStorage ─────────────────────────────────────
  useEffect(() => { localStorage.setItem('nt-notas', JSON.stringify(notas)); }, [notas]);
  useEffect(() => { localStorage.setItem('nt-examenes', JSON.stringify(examenes)); }, [examenes]);
  useEffect(() => { localStorage.setItem('nt-colores', JSON.stringify(coloresAsignaturas)); }, [coloresAsignaturas]);
  useEffect(() => { localStorage.setItem('nt-estructura', JSON.stringify(estructuraAsignaturas)); }, [estructuraAsignaturas]);

  // ── Sincronizar formularios cuando cambian las asignaturas ────────────
  useEffect(() => {
    if (asignaturas.length > 0) {
      if (!nuevaNota.asignatura || !estructuraAsignaturas[nuevaNota.asignatura]) {
        handleAsignaturaChange(asignaturas[0]);
      }
      if (!nuevoExamen.asignatura || !estructuraAsignaturas[nuevoExamen.asignatura]) {
        setNuevoExamen(prev => ({ ...prev, asignatura: asignaturas[0] }));
      }
      if (!simulacion.asignatura || !estructuraAsignaturas[simulacion.asignatura]) {
        const faltantes = getSubelementosFaltantes(asignaturas[0]);
        if (faltantes.length > 0) {
          setSimulacion({ asignatura: asignaturas[0], categoria: faltantes[0].categoria, subelemento: faltantes[0].subelemento, notaSimulada: 5 });
        }
      }
    }
  }, [asignaturas.join(',')]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!nuevaNota.categoria || !nuevaNota.asignatura || !estructuraAsignaturas[nuevaNota.asignatura]) return;
    const cats = Object.keys(estructuraAsignaturas[nuevaNota.asignatura]);
    const primeraCategoria = cats[0];
    const subs = Object.keys(estructuraAsignaturas[nuevaNota.asignatura][primeraCategoria]?.subelementos || {});
    setNuevaNota(prev => ({ ...prev, categoria: primeraCategoria, subelemento: subs[0] || '' }));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!simulacion.asignatura || !estructuraAsignaturas[simulacion.asignatura]) return;
    const faltantes = getSubelementosFaltantes(simulacion.asignatura);
    if (faltantes.length > 0) {
      setSimulacion(prev => ({
        ...prev,
        categoria: faltantes[0].categoria,
        subelemento: faltantes[0].subelemento,
        notaSimulada: 5
      }));
    }
  }, [simulacion.asignatura, notas]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Handlers: exportar / importar datos ──────────────────────────────
  const exportarDatos = () => {
    const datos = {
      version: '1.0',
      exportadoEn: new Date().toISOString(),
      notas,
      examenes,
      estructuraAsignaturas,
      coloresAsignaturas
    };
    const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `notas-universidad-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importarDatos = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const datos = JSON.parse(event.target.result);
        if (datos.notas) setNotas(datos.notas);
        if (datos.examenes) setExamenes(datos.examenes);
        if (datos.estructuraAsignaturas) setEstructuraAsignaturas(datos.estructuraAsignaturas);
        if (datos.coloresAsignaturas) setColoresAsignaturas(datos.coloresAsignaturas);
        alert('✅ Datos importados correctamente');
      } catch {
        alert('❌ Error al importar: el archivo no es válido');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // ── Handlers: formulario notas ────────────────────────────────────────
  const handleAsignaturaChange = (asignatura, tipo = 'nota') => {
    if (!estructuraAsignaturas[asignatura]) return;
    const categorias = Object.keys(estructuraAsignaturas[asignatura]);
    const primeraCategoria = categorias[0];
    const subelementos = Object.keys(estructuraAsignaturas[asignatura][primeraCategoria]?.subelementos || {});

    if (tipo === 'nota') {
      setNuevaNota(prev => ({ ...prev, asignatura, categoria: primeraCategoria, subelemento: subelementos[0] || '' }));
    } else {
      const faltantes = getSubelementosFaltantes(asignatura);
      if (faltantes.length > 0) {
        setSimulacion({ asignatura, categoria: faltantes[0].categoria, subelemento: faltantes[0].subelemento, notaSimulada: 5 });
      } else {
        setSimulacion({ asignatura, categoria: primeraCategoria, subelemento: subelementos[0] || '', notaSimulada: 5 });
      }
    }
  };

  const handleCategoriaChange = (categoria, tipo = 'nota') => {
    const asignatura = tipo === 'nota' ? nuevaNota.asignatura : simulacion.asignatura;
    if (!estructuraAsignaturas[asignatura]?.[categoria]) return;
    const subelementos = Object.keys(estructuraAsignaturas[asignatura][categoria].subelementos);

    if (tipo === 'nota') {
      setNuevaNota(prev => ({ ...prev, categoria, subelemento: subelementos[0] || '' }));
    } else {
      const notasCategoria = notas.filter(n => n.asignatura === asignatura && n.categoria === categoria);
      const disponible = subelementos.find(sub => !notasCategoria.some(n => n.subelemento === sub)) || subelementos[0];
      setSimulacion(prev => ({ ...prev, categoria, subelemento: disponible || '' }));
    }
  };

  const agregarNota = (e) => {
    e.preventDefault();
    if (!nuevaNota.calificacion || !nuevaNota.categoria || !nuevaNota.subelemento) return;
    setNotas(prev => [...prev, { ...nuevaNota, id: Date.now() }]);
    setNuevaNota(prev => ({ ...prev, calificacion: '', descripcion: '', fecha: new Date().toISOString().split('T')[0] }));
  };

  const eliminarNota = (id) => {
    if (window.confirm('¿Eliminar esta nota?')) setNotas(prev => prev.filter(n => n.id !== id));
  };

  const agregarExamen = (e) => {
    e.preventDefault();
    if (!nuevoExamen.nombre || !nuevoExamen.fecha) return;
    setExamenes(prev => [...prev, { ...nuevoExamen, id: Date.now() }]);
    setNuevoExamen({ asignatura: asignaturas[0] || '', nombre: '', fecha: '', descripcion: '' });
    setMostrarModalExamen(false);
  };

  const eliminarExamen = (id) => setExamenes(prev => prev.filter(ex => ex.id !== id));

  // ── Handlers: colores ─────────────────────────────────────────────────
  const cambiarColorAsignatura = (asignatura, nuevoColor) => {
    setColoresAsignaturas(prev => ({ ...prev, [asignatura]: nuevoColor }));
  };

  // ── Handlers: gestión de asignaturas ─────────────────────────────────
  const agregarAsignatura = (nombre) => {
    if (!nombre || estructuraAsignaturas[nombre]) return;
    setEstructuraAsignaturas(prev => ({
      ...prev,
      [nombre]: {
        'Evaluación Continua': { peso: 0.50, subelementos: { 'Parte 1': 1.0 } },
        'Examen Final': { peso: 0.50, subelementos: { 'Examen Final': 1.0 } }
      }
    }));
    const coloresUsados = Object.values(coloresAsignaturas);
    const colorNuevo = COLORES_DISPONIBLES.find(c => !coloresUsados.includes(c.valor))?.valor || COLORES_DISPONIBLES[0].valor;
    setColoresAsignaturas(prev => ({ ...prev, [nombre]: colorNuevo }));
  };

  const eliminarAsignatura = (asignatura) => {
    const notasAsig = notas.filter(n => n.asignatura === asignatura);
    const examenesAsig = examenes.filter(ex => ex.asignatura === asignatura);
    const extras = [];
    if (notasAsig.length > 0) extras.push(`${notasAsig.length} nota(s)`);
    if (examenesAsig.length > 0) extras.push(`${examenesAsig.length} examen(es)`);
    const msg = extras.length > 0
      ? `¿Eliminar "${asignatura}"? También se eliminarán ${extras.join(' y ')} asociados.`
      : `¿Eliminar "${asignatura}"?`;
    if (!window.confirm(msg)) return;
    if (notasAsig.length > 0) setNotas(prev => prev.filter(n => n.asignatura !== asignatura));
    if (examenesAsig.length > 0) setExamenes(prev => prev.filter(ex => ex.asignatura !== asignatura));
    setEstructuraAsignaturas(prev => { const n = { ...prev }; delete n[asignatura]; return n; });
    setColoresAsignaturas(prev => { const n = { ...prev }; delete n[asignatura]; return n; });
  };

  // ── Handlers: gestión de categorías ──────────────────────────────────
  const agregarCategoria = (asignatura, nombre) => {
    if (!nombre || !asignatura) return;
    if (estructuraAsignaturas[asignatura][nombre]) {
      alert('Ya existe una categoría con ese nombre'); return;
    }
    setEstructuraAsignaturas(prev => ({
      ...prev,
      [asignatura]: {
        ...prev[asignatura],
        [nombre]: { peso: 0.10, subelementos: { 'Parte 1': 1.0 } }
      }
    }));
  };

  const eliminarCategoria = (asignatura, categoria) => {
    const notasAfectadas = notas.filter(n => n.asignatura === asignatura && n.categoria === categoria).length;
    const msg = notasAfectadas > 0
      ? `¿Eliminar "${categoria}"? Se eliminarán ${notasAfectadas} nota(s).`
      : `¿Eliminar la categoría "${categoria}"?`;
    if (!window.confirm(msg)) return;
    if (notasAfectadas > 0) setNotas(prev => prev.filter(n => !(n.asignatura === asignatura && n.categoria === categoria)));
    setEstructuraAsignaturas(prev => {
      const asigCopy = { ...prev[asignatura] };
      delete asigCopy[categoria];
      return { ...prev, [asignatura]: asigCopy };
    });
  };

  const renombrarCategoria = (asignatura, categoriaVieja, categoriaNueva) => {
    const nombre = categoriaNueva.trim();
    if (!nombre || nombre === categoriaVieja) return;
    if (estructuraAsignaturas[asignatura][nombre]) { alert('Ya existe una categoría con ese nombre'); return; }
    setNotas(prev => prev.map(n =>
      n.asignatura === asignatura && n.categoria === categoriaVieja ? { ...n, categoria: nombre } : n
    ));
    setEstructuraAsignaturas(prev => {
      const asigCopy = { ...prev[asignatura] };
      const data = asigCopy[categoriaVieja];
      delete asigCopy[categoriaVieja];
      asigCopy[nombre] = data;
      return { ...prev, [asignatura]: asigCopy };
    });
  };

  const actualizarPesoCategoria = (asignatura, categoria, valorPorcentaje) => {
    const peso = Math.max(0, Math.min(1, (parseFloat(valorPorcentaje) || 0) / 100));
    setEstructuraAsignaturas(prev => ({
      ...prev,
      [asignatura]: { ...prev[asignatura], [categoria]: { ...prev[asignatura][categoria], peso } }
    }));
  };

  // ── Handlers: gestión de subelementos ────────────────────────────────
  const agregarSubelemento = (asignatura, categoria, nombreSub) => {
    const nombre = nombreSub.trim();
    if (!nombre) return;
    if (estructuraAsignaturas[asignatura][categoria].subelementos[nombre]) {
      alert('Ya existe una subevaluación con ese nombre'); return;
    }
    const subsActuales = estructuraAsignaturas[asignatura][categoria].subelementos;
    const n = Object.keys(subsActuales).length + 1;
    const pesoIgual = parseFloat((1 / n).toFixed(6));
    const nuevosSubs = {};
    Object.keys(subsActuales).forEach(sub => { nuevosSubs[sub] = pesoIgual; });
    nuevosSubs[nombre] = pesoIgual;
    setEstructuraAsignaturas(prev => ({
      ...prev,
      [asignatura]: {
        ...prev[asignatura],
        [categoria]: { ...prev[asignatura][categoria], subelementos: nuevosSubs }
      }
    }));
  };

  const eliminarSubelemento = (asignatura, categoria, subelemento) => {
    const notasAfectadas = notas.filter(n =>
      n.asignatura === asignatura && n.categoria === categoria && n.subelemento === subelemento
    ).length;
    const msg = notasAfectadas > 0
      ? `¿Eliminar "${subelemento}"? Se eliminarán ${notasAfectadas} nota(s).`
      : `¿Eliminar "${subelemento}"?`;
    if (!window.confirm(msg)) return;
    if (notasAfectadas > 0) setNotas(prev => prev.filter(n => !(n.asignatura === asignatura && n.categoria === categoria && n.subelemento === subelemento)));
    setEstructuraAsignaturas(prev => {
      const newSubs = { ...prev[asignatura][categoria].subelementos };
      delete newSubs[subelemento];
      const keys = Object.keys(newSubs);
      if (keys.length > 0) {
        const total = keys.reduce((sum, k) => sum + newSubs[k], 0);
        if (total > 0 && total !== 1) keys.forEach(k => { newSubs[k] = parseFloat((newSubs[k] / total).toFixed(6)); });
      }
      return { ...prev, [asignatura]: { ...prev[asignatura], [categoria]: { ...prev[asignatura][categoria], subelementos: newSubs } } };
    });
  };

  const renombrarSubelemento = (asignatura, categoria, subViejo, subNuevo) => {
    const nombre = subNuevo.trim();
    if (!nombre || nombre === subViejo) return;
    if (estructuraAsignaturas[asignatura][categoria].subelementos[nombre]) { alert('Ya existe una subevaluación con ese nombre'); return; }
    setNotas(prev => prev.map(n =>
      n.asignatura === asignatura && n.categoria === categoria && n.subelemento === subViejo ? { ...n, subelemento: nombre } : n
    ));
    setEstructuraAsignaturas(prev => {
      const newSubs = { ...prev[asignatura][categoria].subelementos };
      const peso = newSubs[subViejo];
      delete newSubs[subViejo];
      newSubs[nombre] = peso;
      return { ...prev, [asignatura]: { ...prev[asignatura], [categoria]: { ...prev[asignatura][categoria], subelementos: newSubs } } };
    });
  };

  const actualizarPesoSubelemento = (asignatura, categoria, subelemento, valorPorcentaje) => {
    const peso = Math.max(0, Math.min(1, (parseFloat(valorPorcentaje) || 0) / 100));
    setEstructuraAsignaturas(prev => ({
      ...prev,
      [asignatura]: {
        ...prev[asignatura],
        [categoria]: {
          ...prev[asignatura][categoria],
          subelementos: { ...prev[asignatura][categoria].subelementos, [subelemento]: peso }
        }
      }
    }));
  };

  // ── Cálculos ──────────────────────────────────────────────────────────
  const calcularNotaAcumulada = (asignatura) => {
    const notasAsig = notas.filter(n => n.asignatura === asignatura);
    if (notasAsig.length === 0 || !estructuraAsignaturas[asignatura]) return 0;
    const estructura = estructuraAsignaturas[asignatura];
    let total = 0;
    Object.keys(estructura).forEach(categoria => {
      const info = estructura[categoria];
      const notasCat = notasAsig.filter(n => n.categoria === categoria);
      if (notasCat.length === 0) return;
      let sumaSubs = 0, pesoSubs = 0;
      Object.keys(info.subelementos).forEach(sub => {
        const notasSub = notasCat.filter(n => n.subelemento === sub);
        if (notasSub.length > 0) {
          const prom = notasSub.reduce((s, n) => s + parseFloat(n.calificacion), 0) / notasSub.length;
          sumaSubs += prom * info.subelementos[sub];
          pesoSubs += info.subelementos[sub];
        }
      });
      if (pesoSubs > 0) total += (sumaSubs / pesoSubs) * info.peso;
    });
    return total * 10;
  };

  const calcularPromedioAsignatura = (asignatura) => {
    const notasAsig = notas.filter(n => n.asignatura === asignatura);
    if (notasAsig.length === 0 || !estructuraAsignaturas[asignatura]) return 0;
    const estructura = estructuraAsignaturas[asignatura];
    let sumaPond = 0, pesoTotal = 0;
    Object.keys(estructura).forEach(categoria => {
      const info = estructura[categoria];
      const notasCat = notasAsig.filter(n => n.categoria === categoria);
      if (notasCat.length === 0) return;
      let sumaSubs = 0, pesoSubs = 0;
      Object.keys(info.subelementos).forEach(sub => {
        const notasSub = notasCat.filter(n => n.subelemento === sub);
        if (notasSub.length > 0) {
          const prom = notasSub.reduce((s, n) => s + parseFloat(n.calificacion), 0) / notasSub.length;
          sumaSubs += prom * info.subelementos[sub];
          pesoSubs += info.subelementos[sub];
        }
      });
      if (pesoSubs > 0) { sumaPond += (sumaSubs / pesoSubs) * info.peso; pesoTotal += info.peso; }
    });
    return pesoTotal > 0 ? (sumaPond / pesoTotal) * 10 : 0;
  };

  const getSubelementosFaltantes = (asignatura) => {
    if (!estructuraAsignaturas[asignatura]) return [];
    const notasAsig = notas.filter(n => n.asignatura === asignatura);
    const estructura = estructuraAsignaturas[asignatura];
    const faltantes = [];
    Object.keys(estructura).forEach(categoria => {
      const info = estructura[categoria];
      Object.keys(info.subelementos).forEach(sub => {
        if (!notasAsig.some(n => n.categoria === categoria && n.subelemento === sub)) {
          faltantes.push({ categoria, subelemento: sub, peso: info.peso * info.subelementos[sub] });
        }
      });
    });
    return faltantes;
  };

  const obtenerNotaPorElemento = (asignatura, categoria, subelemento) => {
    const nota = notas.find(n => n.asignatura === asignatura && n.categoria === categoria && n.subelemento === subelemento);
    return nota ? parseFloat(nota.calificacion) : null;
  };

  const simularNota = () => {
    const { asignatura, categoria, subelemento, notaSimulada } = simulacion;
    if (!estructuraAsignaturas[asignatura]) return 0;
    const yaCalificado = notas.some(n => n.asignatura === asignatura && n.categoria === categoria && n.subelemento === subelemento);
    if (yaCalificado) return calcularPromedioAsignatura(asignatura);
    const notasConSim = [...notas, { asignatura, categoria, subelemento, calificacion: notaSimulada, id: 'sim' }];
    const estructura = estructuraAsignaturas[asignatura];
    let sumaPond = 0, pesoTotal = 0;
    Object.keys(estructura).forEach(cat => {
      const info = estructura[cat];
      const notasCat = notasConSim.filter(n => n.asignatura === asignatura && n.categoria === cat);
      if (notasCat.length === 0) return;
      let sumaSubs = 0, pesoSubs = 0;
      Object.keys(info.subelementos).forEach(sub => {
        const notasSub = notasCat.filter(n => n.subelemento === sub);
        if (notasSub.length > 0) {
          const prom = notasSub.reduce((s, n) => s + parseFloat(n.calificacion), 0) / notasSub.length;
          sumaSubs += prom * info.subelementos[sub];
          pesoSubs += info.subelementos[sub];
        }
      });
      if (pesoSubs > 0) { sumaPond += (sumaSubs / pesoSubs) * info.peso; pesoTotal += info.peso; }
    });
    return pesoTotal > 0 ? (sumaPond / pesoTotal) * 10 : 0;
  };

  const calcularPromedioGeneral = () => {
    const promedios = asignaturas.map(a => calcularPromedioAsignatura(a)).filter(p => p > 0);
    return promedios.length > 0 ? promedios.reduce((s, p) => s + p, 0) / promedios.length : 0;
  };

  const getProximosExamenes = () => {
    const hoy = new Date();
    return examenes.filter(ex => new Date(ex.fecha) >= hoy).sort((a, b) => new Date(a.fecha) - new Date(b.fecha)).slice(0, 5);
  };

  const calcularPromediosPorCategoria = () => {
    const todasCats = new Set();
    Object.values(estructuraAsignaturas).forEach(asigData => Object.keys(asigData).forEach(cat => todasCats.add(cat)));
    return Array.from(todasCats).map(cat => {
      let totalNotas = 0, sumaNotas = 0;
      asignaturas.forEach(asig => {
        if (!estructuraAsignaturas[asig]?.[cat]) return;
        const notasCat = notas.filter(n => n.asignatura === asig && n.categoria === cat);
        if (notasCat.length > 0) {
          sumaNotas += notasCat.reduce((s, n) => s + parseFloat(n.calificacion), 0) / notasCat.length;
          totalNotas++;
        }
      });
      const label = cat.length > 18 ? cat.substring(0, 15) + '…' : cat;
      return { categoria: label, promedio: totalNotas > 0 ? parseFloat((sumaNotas / totalNotas).toFixed(2)) : 0 };
    });
  };

  const getInfoPesos = () => {
    if (!nuevaNota.asignatura || !nuevaNota.categoria || !estructuraAsignaturas[nuevaNota.asignatura]) return '';
    const cat = estructuraAsignaturas[nuevaNota.asignatura][nuevaNota.categoria];
    if (!cat) return '';
    const pesoSub = cat.subelementos[nuevaNota.subelemento] || 0;
    return `${formatoNumero((cat.peso * 100).toFixed(0))}% × ${formatoNumero((pesoSub * 100).toFixed(1))}% = ${formatoNumero((cat.peso * pesoSub * 100).toFixed(1))}%`;
  };

  const sumaPesosCategoria = (asignatura) => {
    if (!estructuraAsignaturas[asignatura]) return 0;
    return Object.values(estructuraAsignaturas[asignatura]).reduce((s, cat) => s + cat.peso, 0);
  };

  const sumaPesosSubelementos = (asignatura, categoria) => {
    if (!estructuraAsignaturas[asignatura]?.[categoria]) return 0;
    return Object.values(estructuraAsignaturas[asignatura][categoria].subelementos).reduce((s, p) => s + p, 0);
  };

  // ── Datos derivados ───────────────────────────────────────────────────
  const estadisticas = {
    totalNotas: notas.length,
    aprobadas: notas.filter(n => parseFloat(n.calificacion) >= 5).length,
    suspensas: notas.filter(n => parseFloat(n.calificacion) < 5).length,
    notaMedia: notas.length > 0 ? notas.reduce((s, n) => s + parseFloat(n.calificacion), 0) / notas.length : 0
  };

  const promedioGeneral = calcularPromedioGeneral();
  const proximosExamenes = getProximosExamenes();
  const datosPromedioPorCategoria = calcularPromediosPorCategoria();

  const datosGraficoAsignaturas = asignaturas.map(asignatura => ({
    asignatura,
    nombre: asignatura.length > 25 ? asignatura.substring(0, 22) + '…' : asignatura,
    promedio: parseFloat(calcularPromedioAsignatura(asignatura).toFixed(2))
  }));

  const datosRadar = asignaturas.map(asignatura => ({
    asignatura: asignatura.split(' ').slice(0, 2).join(' '),
    nota: parseFloat(calcularPromedioAsignatura(asignatura).toFixed(2))
  }));

  const datosEvolucionTemporal = notas.length > 0
    ? [...notas].sort((a, b) => new Date(a.fecha) - new Date(b.fecha)).map(n => ({ ...n, calificacion: parseFloat(n.calificacion) }))
    : [];

  const categoriasDisponibles = nuevaNota.asignatura && estructuraAsignaturas[nuevaNota.asignatura]
    ? Object.keys(estructuraAsignaturas[nuevaNota.asignatura]) : [];
  const subelementosDisponibles = nuevaNota.asignatura && nuevaNota.categoria && estructuraAsignaturas[nuevaNota.asignatura]?.[nuevaNota.categoria]
    ? Object.keys(estructuraAsignaturas[nuevaNota.asignatura][nuevaNota.categoria].subelementos) : [];
  const categoriasSimulacion = simulacion.asignatura && estructuraAsignaturas[simulacion.asignatura]
    ? Object.keys(estructuraAsignaturas[simulacion.asignatura]) : [];
  const subelementosSimulacion = simulacion.asignatura && simulacion.categoria && estructuraAsignaturas[simulacion.asignatura]?.[simulacion.categoria]
    ? Object.keys(estructuraAsignaturas[simulacion.asignatura][simulacion.categoria].subelementos).filter(sub => {
        return !notas.some(n => n.asignatura === simulacion.asignatura && n.categoria === simulacion.categoria && n.subelemento === sub);
      })
    : [];

  const notaActualSimulacion = calcularNotaAcumulada(simulacion.asignatura);
  const notaConSimulacion = simularNota();
  const diferenciaSimulacion = notaConSimulacion - notaActualSimulacion;

  return (
    <NotasContext.Provider value={{
      notas, examenes, estructuraAsignaturas, coloresAsignaturas, asignaturas,
      nuevaNota, setNuevaNota, nuevoExamen, setNuevoExamen, simulacion, setSimulacion,
      vistaActual, setVistaActual, mostrarModalSimulador, setMostrarModalSimulador, mostrarModalExamen, setMostrarModalExamen,
      exportarDatos, importarDatos,
      handleAsignaturaChange, handleCategoriaChange,
      agregarNota, eliminarNota, agregarExamen, eliminarExamen,
      cambiarColorAsignatura,
      agregarAsignatura, eliminarAsignatura,
      agregarCategoria, eliminarCategoria, renombrarCategoria, actualizarPesoCategoria,
      agregarSubelemento, eliminarSubelemento, renombrarSubelemento, actualizarPesoSubelemento,
      calcularNotaAcumulada, calcularPromedioAsignatura, getSubelementosFaltantes,
      obtenerNotaPorElemento, simularNota, getInfoPesos,
      sumaPesosCategoria, sumaPesosSubelementos,
      estadisticas, promedioGeneral, proximosExamenes, datosPromedioPorCategoria,
      datosGraficoAsignaturas, datosRadar, datosEvolucionTemporal,
      categoriasDisponibles, subelementosDisponibles,
      categoriasSimulacion, subelementosSimulacion,
      notaActualSimulacion, notaConSimulacion, diferenciaSimulacion
    }}>
      {children}
    </NotasContext.Provider>
  );
}

export const useNotas = () => useContext(NotasContext);
