import { Send, Loader2 } from 'lucide-react';

export default function RequestForm({
  formData,
  submitting,
  onChange,
  onSubmit,
  submitText = "Crear Solicitud",
  titlePlaceholder = "Título de la solicitud",
  descriptionPlaceholder = "Describe tu problema o solicitud..."
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Campo Título */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Título
        </label>
        <input
          type="text"
          placeholder={titlePlaceholder}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200"
          value={formData.title}
          onChange={(e) => onChange('title', e.target.value)}
          disabled={submitting}
          required
        />
      </div>

      {/* Campo Descripción */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Descripción
        </label>
        <textarea
          placeholder={descriptionPlaceholder}
          rows="4"
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200 resize-none"
          value={formData.description}
          onChange={(e) => onChange('description', e.target.value)}
          disabled={submitting}
          required
        />
      </div>

      {/* Botón de envío */}
      <button
        type="submit"
        disabled={submitting || !formData.title || !formData.description}
        className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
      >
        {submitting ? (
          <>
            <Loader2 size={20} className="animate-spin mr-3" />
            <span>Procesando...</span>
          </>
        ) : (
          <>
            <Send size={18} className="mr-2" />
            <span>{submitText}</span>
          </>
        )}
      </button>
    </form>
  );
}