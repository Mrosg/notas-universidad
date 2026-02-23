import { Monitor } from 'lucide-react';

export default function Header() {
  return (
    <header className="mb-10 text-center animate-fadeIn">
      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl blur-xl opacity-50 animate-pulse-slow"></div>
          <div className="relative bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 p-4 rounded-3xl shadow-neon-tech">
            <Monitor className="w-10 h-10 text-white animate-float" />
          </div>
        </div>
        <div>
          <h1 className="text-6xl font-black bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
            NoteTrack
          </h1>
          <p className="text-gray-600 text-lg font-medium mt-2">Gestor de notas universitarias</p>
        </div>
      </div>
    </header>
  );
}
