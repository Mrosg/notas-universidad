import { NotasProvider, useNotas } from './context/NotasContext';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Dashboard from './views/Dashboard';
import Tabla from './views/Tabla';
import Progreso from './views/Progreso';
import Graficos from './views/Graficos';
import NotasView from './views/NotasView';
import Calendario from './views/Calendario';
import Ajustes from './views/Ajustes';
import ModalSimulador from './views/ModalSimulador';
import ModalExamen from './views/ModalExamen';

function AppContent() {
  const { vistaActual, mostrarModalSimulador, mostrarModalExamen } = useNotas();
  return (
    <div className="min-h-screen particles-bg-tech relative overflow-hidden">
      <div className="fixed inset-0 gradient-tech opacity-10 pointer-events-none"></div>
      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        <Header />
        <Navbar />
        {vistaActual === 'dashboard'  && <Dashboard />}
        {vistaActual === 'tabla'      && <Tabla />}
        {vistaActual === 'progreso'   && <Progreso />}
        {vistaActual === 'graficos'   && <Graficos />}
        {vistaActual === 'notas'      && <NotasView />}
        {vistaActual === 'calendario' && <Calendario />}
        {vistaActual === 'ajustes'    && <Ajustes />}
        {mostrarModalSimulador && <ModalSimulador />}
        {mostrarModalExamen    && <ModalExamen />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <NotasProvider>
      <AppContent />
    </NotasProvider>
  );
}
