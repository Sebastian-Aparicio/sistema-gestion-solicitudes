import { Send, X, MessageSquare, Loader2 } from 'lucide-react';

export default function ResponsePanel({
  selectedRequest,
  response,
  loading,
  onChangeResponse,
  onSendResponse,
  onCancel
}) {
  if (!selectedRequest) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-500">
        <MessageSquare size={48} className="text-gray-300 mb-4" />
        <p className="text-lg font-medium text-gray-600 mb-2">Selecciona una solicitud</p>
        <p className="text-gray-400 text-center max-w-md">
          Elige una solicitud de la lista para enviar una respuesta al cliente
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
    
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <MessageSquare size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-blue-800 text-sm mb-2">Problema del cliente:</p>
            <p className="text-blue-700 text-sm leading-relaxed">{selectedRequest.description}</p>
          </div>
        </div>
      </div>
      
     
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Tu respuesta
        </label>
        <textarea
          placeholder="Escribe tu respuesta detallada al cliente..."
          rows="5"
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 resize-none"
          value={response}
          onChange={(e) => onChangeResponse(e.target.value)}
          disabled={loading}
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={onSendResponse}
          disabled={loading || !response.trim()}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-400 text-white px-4 py-2.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl flex-1 justify-center"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Enviando...</span>
            </>
          ) : (
            <>
              <Send size={18} />
              <span>Enviar Respuesta</span>
            </>
          )}
        </button>
        
        <button
          onClick={onCancel}
          disabled={loading}
          className="flex items-center space-x-2 bg-slate-500 hover:bg-slate-600 disabled:bg-slate-300 text-white px-4 py-2.5 rounded-xl transition-colors duration-200 shadow-sm hover:shadow-md"
        >
          <X size={18} />
          <span>Cancelar</span>
        </button>
      </div>
    </div>
  );
}