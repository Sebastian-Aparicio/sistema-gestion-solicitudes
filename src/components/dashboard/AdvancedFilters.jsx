import { Search, Filter, RefreshCw, X, Check, User, Calendar, FileText } from 'lucide-react';

export default function AdvancedFilters({
  filters,
  searchTerm,
  loading,
  onFilterChange,
  onSearchChange,
  onSearch,
  onApplyFilters,
  onClearFilters,
  onRefresh
}) {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
      {/* Header Mejorado */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Filter size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Búsqueda y Filtros</h2>
            <p className="text-gray-600 text-sm">Filtra y busca solicitudes específicas</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 w-full lg:w-auto">
          <button
            onClick={onApplyFilters}
            disabled={loading}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 text-white px-4 py-2.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex-1 lg:flex-none justify-center"
          >
            <Check size={18} />
            <span>Aplicar Filtros</span>
          </button>
          
          <button
            onClick={onClearFilters}
            disabled={loading}
            className="flex items-center space-x-2 bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white px-4 py-2.5 rounded-xl transition-colors duration-200 shadow-sm hover:shadow-md disabled:cursor-not-allowed flex-1 lg:flex-none justify-center"
          >
            <X size={18} />
            <span>Limpiar</span>
          </button>
          
          <button
            onClick={onRefresh}
            disabled={loading}
            className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 text-white px-4 py-2.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex-1 lg:flex-none justify-center"
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            <span>Actualizar</span>
          </button>
        </div>
      </div>

      {/* Búsqueda por texto - Mejorado */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
          <Search size={18} className="mr-2 text-purple-500" />
          Búsqueda por texto
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Buscar en títulos, descripciones o clientes..."
              className="w-full px-4 py-3 pl-11 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 hover:border-gray-400"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && onSearch()}
            />
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
          <button
            onClick={onSearch}
            disabled={loading || !searchTerm.trim()}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-300 disabled:to-gray-400 text-white px-6 py-3 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:cursor-not-allowed sm:w-auto w-full justify-center"
          >
            <Search size={18} />
            <span>Buscar</span>
          </button>
        </div>
      </div>

      {/* Filtros avanzados - Mejorados */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Estado */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 flex items-center">
            <FileText size={16} className="mr-2 text-purple-500" />
            Estado
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 hover:border-gray-400 appearance-none bg-white"
          >
            <option value="all">Todos los estados</option>
            <option value="pending">🟡 Pendiente</option>
            <option value="in_progress">🔵 En Progreso</option>
            <option value="resolved">🟢 Resuelto</option>
          </select>
        </div>

        {/* Cliente */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 flex items-center">
            <User size={16} className="mr-2 text-purple-500" />
            Cliente
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Nombre del cliente"
              className="w-full px-4 py-3 pl-10 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 hover:border-gray-400"
              value={filters.client}
              onChange={(e) => onFilterChange('client', e.target.value)}
            />
            <User size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Desde */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 flex items-center">
            <Calendar size={16} className="mr-2 text-purple-500" />
            Desde
          </label>
          <div className="relative">
            <input
              type="date"
              className="w-full px-4 py-3 pl-10 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 hover:border-gray-400 appearance-none"
              value={filters.dateFrom}
              onChange={(e) => onFilterChange('dateFrom', e.target.value)}
            />
            <Calendar size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Hasta */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 flex items-center">
            <Calendar size={16} className="mr-2 text-purple-500" />
            Hasta
          </label>
          <div className="relative">
            <input
              type="date"
              className="w-full px-4 py-3 pl-10 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 hover:border-gray-400 appearance-none"
              value={filters.dateTo}
              onChange={(e) => onFilterChange('dateTo', e.target.value)}
            />
            <Calendar size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Estado activo de filtros */}
      {(filters.status !== 'all' || filters.client || filters.dateFrom || filters.dateTo) && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-700 flex items-center">
            <Filter size={14} className="mr-2" />
            <span className="font-medium">Filtros activos:</span>
            {filters.status !== 'all' && <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Estado: {filters.status}</span>}
            {filters.client && <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Cliente: {filters.client}</span>}
            {filters.dateFrom && <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Desde: {filters.dateFrom}</span>}
            {filters.dateTo && <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Hasta: {filters.dateTo}</span>}
          </p>
        </div>
      )}
    </div>
  );
}