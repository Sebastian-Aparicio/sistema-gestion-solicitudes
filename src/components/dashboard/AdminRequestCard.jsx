export default function AdminRequestCard({ 
  request, 
  onDelete, 
  onUpdateStatus,
  loading 
}) {
  const handleStatusChange = (e) => {
    onUpdateStatus(request.id, e.target.value);
  };

  const handleDelete = () => {
    // Solo llama a onDelete - la confirmación la maneja el AdminDashboard
    onDelete(request.id);
  };

  return (
    <tr className="border-t hover:bg-gray-50 transition-colors duration-150">
      <td className="p-3 font-mono text-sm text-gray-600">{request.id}</td>
      <td className="p-3">
        <div>
          <div className="font-medium text-gray-900">{request.title}</div>
          <div className="text-sm text-gray-500 truncate max-w-xs">
            {request.description}
          </div>
        </div>
      </td>
      <td className="p-3 text-gray-700">{request.clientName || 'Cliente'}</td>
      <td className="p-3 text-gray-700">{request.supportName || 'No asignado'}</td>
      <td className="p-3">
        <select
          value={request.status}
          onChange={handleStatusChange}
          className={`px-3 py-1.5 rounded-lg text-sm border-2 font-medium transition-colors duration-200 ${
            request.status === 'pending' 
              ? 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:border-yellow-300' :
            request.status === 'in_progress' 
              ? 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-300' :
              'bg-green-50 text-green-700 border-green-200 hover:border-green-300'
          }`}
        >
          <option value="pending">Pendiente</option>
          <option value="in_progress">En Progreso</option>
          <option value="resolved">Resuelto</option>
        </select>
      </td>
      <td className="p-3 text-sm text-gray-500">
        {new Date(request.createdAt).toLocaleDateString()}
      </td>
      <td className="p-3">
        <button
          onClick={handleDelete}
          disabled={loading}
          className="bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-md disabled:cursor-not-allowed"
        >
          {loading ? 'Eliminando...' : 'Eliminar'}
        </button>
      </td>
    </tr>
  );
}