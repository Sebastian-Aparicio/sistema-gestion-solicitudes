import { Trash2, Clock, PlayCircle, CheckCircle, Calendar, MessageCircle } from 'lucide-react';

export default function RequestCard({ 
  request, 
  onDelete, 
  loading,
  showDelete = true 
}) {
  const handleDelete = () => {
    if (onDelete) {
      onDelete(request.id);
    }
  };

  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        bgColor: 'bg-amber-50',
        textColor: 'text-amber-700',
        borderColor: 'border-amber-200',
        icon: Clock,
        text: 'Pendiente'
      },
      in_progress: {
        bgColor: 'bg-blue-50',
        textColor: 'text-blue-700', 
        borderColor: 'border-blue-200',
        icon: PlayCircle,
        text: 'En Progreso'
      },
      resolved: {
        bgColor: 'bg-emerald-50',
        textColor: 'text-emerald-700',
        borderColor: 'border-emerald-200',
        icon: CheckCircle,
        text: 'Resuelto'
      }
    };
    return configs[status] || configs.pending;
  };

  const statusConfig = getStatusConfig(request.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-200">
      
      {/* Header: Título + Estado + Acciones */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-800 text-lg mb-1">{request.title}</h3>
          <div className="flex items-center space-x-3">
            {/* Badge de estado - CON COLORES EXPLÍCITOS */}
            <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusConfig.bgColor} ${statusConfig.textColor} border ${statusConfig.borderColor}`}>
              <StatusIcon size={12} />
              <span>{statusConfig.text}</span>
            </div>
            
            {/* Fecha */}
            <div className="flex items-center space-x-1 text-gray-500 text-xs">
              <Calendar size={12} />
              <span>{new Date(request.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Botón eliminar - ROJO MÁS SUAVE */}
        {showDelete && (
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex items-center space-x-1.5 bg-rose-300 hover:bg-rose-400 disabled:bg-rose-200 text-white px-3 py-1.5 rounded-lg text-xs transition-colors duration-200 ml-2"
          >
            <Trash2 size={12} />
            <span>Eliminar</span>
          </button>
        )}
      </div>

      {/* Descripción */}
      <p className="text-gray-600 mb-4 leading-relaxed">{request.description}</p>
      
      {/* Respuesta del soporte */}
      {request.response && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <div className="flex items-start space-x-3">
            <MessageCircle size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <strong className="text-blue-800 text-sm block mb-1">Respuesta del soporte:</strong>
              <p className="text-blue-700 text-sm leading-relaxed">{request.response}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}