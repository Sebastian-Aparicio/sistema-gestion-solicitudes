import { FileText, Clock, PlayCircle, CheckCircle } from 'lucide-react';

export default function AdminStats({ stats }) {
  const statCards = [
    {
      value: stats.total,
      label: 'Total Solicitudes',
      color: 'purple',
      icon: FileText
    },
    {
      value: stats.pending,
      label: 'Pendientes',
      color: 'amber',
      icon: Clock
    },
    {
      value: stats.in_progress,
      label: 'En Progreso',
      color: 'blue',
      icon: PlayCircle
    },
    {
      value: stats.resolved,
      label: 'Resueltas',
      color: 'emerald',
      icon: CheckCircle
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {statCards.map((card) => {
        const IconComponent = card.icon;
        return (
          <div 
            key={card.label}
            className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className={`text-3xl font-bold text-${card.color}-600 mb-1`}>
                  {card.value}
                </div>
                <div className="text-gray-600 font-medium">{card.label}</div>
              </div>
              <div className={`w-12 h-12 bg-${card.color}-100 rounded-xl flex items-center justify-center`}>
                <IconComponent size={24} className={`text-${card.color}-600`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}