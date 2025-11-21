import RequestCard from './RequestCard';
import { Loader2, Inbox } from 'lucide-react';

export default function RequestList({ 
  requests, 
  loading, 
  onRefresh, 
  onDelete,
  emptyMessage = "No hay solicitudes",
  showDelete = true,
  customCard: CustomCard
}) {
  return (
    <div className="h-full">
      {loading ? (
        // Estado de carga moderno
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 size={48} className="text-gray-400 animate-spin mb-4" />
          <p className="text-gray-600 text-lg">Cargando solicitudes...</p>
        </div>
      ) : requests.length === 0 ? (
        // Estado vacío moderno
        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
          <Inbox size={64} className="text-gray-300 mb-4" />
          <p className="text-xl font-medium text-gray-600 mb-2">{emptyMessage}</p>
          <p className="text-gray-400 text-center max-w-md">
            No se encontraron solicitudes. Crea una nueva para comenzar.
          </p>
        </div>
      ) : (
        // Lista de solicitudes
        <div className="space-y-4 max-h-full overflow-y-auto pr-2">
          {requests.map(request => 
            CustomCard ? (
              <CustomCard 
                key={request.id}
                request={request}
                onDelete={onDelete}
                loading={loading}
              />
            ) : (
              <RequestCard
                key={request.id}
                request={request}
                onDelete={onDelete}
                loading={loading}
                showDelete={showDelete}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}