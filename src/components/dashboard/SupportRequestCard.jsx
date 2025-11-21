import StatusActions from "./StatusActions";
import { User, Calendar } from "lucide-react";

export default function SupportRequestCard({
  request,
  onDelete,
  loading,
  onUpdateStatus,
  onSelectResponse,
}) {
  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        bgColor: "bg-amber-50",
        textColor: "text-amber-700",
        borderColor: "border-amber-200",
        text: "Pendiente",
      },
      in_progress: {
        bgColor: "bg-blue-50",
        textColor: "text-blue-700",
        borderColor: "border-blue-200",
        text: "En Progreso",
      },
      resolved: {
        bgColor: "bg-emerald-50",
        textColor: "text-emerald-700",
        borderColor: "border-emerald-200",
        text: "Resuelto",
      },
    };
    return configs[status] || configs.pending;
  };

  const statusConfig = getStatusConfig(request.status);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-200">
    
      <div className="mb-4">
        <h3 className="font-bold text-gray-800 text-lg mb-2">
          {request.title}
        </h3>
        <div className="flex items-center space-x-3">
          
          <div className="flex items-center space-x-1 text-gray-600 text-sm">
            <User size={14} />
            <span>Cliente: {request.clientName || "Cliente"}</span>
          </div>

         
          {request.createdAt && (
            <div className="flex items-center space-x-1 text-gray-500 text-xs">
              <Calendar size={12} />
              <span>{new Date(request.createdAt).toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </div>


      <p className="text-gray-600 mb-4 leading-relaxed">
        {request.description}
      </p>

  
      <div className="mb-4">
        <StatusActions
          request={request}
          onUpdateStatus={onUpdateStatus}
          onSelectResponse={onSelectResponse}
          loading={loading}
        />
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div
          className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusConfig.bgColor} ${statusConfig.textColor} border ${statusConfig.borderColor}`}
        >
          <span>{statusConfig.text}</span>
        </div>

        {request.supportName && (
          <div className="text-xs text-gray-500">
            Atendiendo:{" "}
            <span className="font-medium text-blue-600">
              {request.supportName}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
