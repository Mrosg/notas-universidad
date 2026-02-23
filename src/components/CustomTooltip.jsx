import { formatoNumero } from '../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl p-4 shadow-neon border-2 border-white/30 animate-fadeInScale">
        <p className="font-bold text-gray-800 mb-2 text-sm">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="text-sm font-semibold">
            {entry.name}: {formatoNumero(entry.value.toFixed(2))}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default CustomTooltip;
