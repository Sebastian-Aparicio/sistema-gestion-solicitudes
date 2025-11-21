import { Play, CheckCircle, MessageCircle } from 'lucide-react';

export default function StatusActions({ 
  request, 
  onUpdateStatus, 
  onSelectResponse,
  loading 
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {request.status === 'pending' && (
        <button
          onClick={() => onUpdateStatus(request.id, 'in_progress')}
          disabled={loading}
          className="flex items-center space-x-1.5 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-3 py-2 rounded-lg text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
        >
          <Play size={14} />
          <span>Tomar Solicitud</span>
        </button>
      )}
      
      {request.status === 'in_progress' && (
        <>
          <button
            onClick={() => onUpdateStatus(request.id, 'resolved')}
            disabled={loading}
            className="flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white px-3 py-2 rounded-lg text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            <CheckCircle size={14} />
            <span>Marcar Resuelto</span>
          </button>
          <button
            onClick={() => onSelectResponse(request)}
            disabled={loading}
            className="flex items-center space-x-1.5 bg-slate-500 hover:bg-slate-600 disabled:bg-slate-300 text-white px-3 py-2 rounded-lg text-sm transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            <MessageCircle size={14} />
            <span>Responder</span>
          </button>
        </>
      )}
    </div>
  );
}