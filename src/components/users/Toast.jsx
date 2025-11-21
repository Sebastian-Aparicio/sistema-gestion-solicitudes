import { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Info, 
  X,
  AlertTriangle
} from 'lucide-react';

const Toast = ({ 
  message, 
  type = 'info', 
  duration = 5000, 
  onClose,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  onConfirm,
  onCancel
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertTriangle,
    info: Info,
    confirmation: AlertCircle
  };

  const styles = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    confirmation: 'bg-amber-50 border-amber-200 text-amber-800'
  };

  const Icon = icons[type];

  // Extraer mensaje real si es objeto
  const getDisplayMessage = () => {
    if (typeof message === 'string') return message;
    if (message && typeof message === 'object' && message.message) return message.message;
    return String(message);
  };

  const displayMessage = getDisplayMessage();

  useEffect(() => {
    setIsVisible(true);

    if (type !== 'confirmation' && duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, type, onClose]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div className={`
      transform transition-all duration-300 ease-in-out
      ${isVisible 
        ? 'translate-x-0 opacity-100 scale-100' 
        : 'translate-x-full opacity-0 scale-95'
      }
      relative overflow-hidden rounded-xl border shadow-lg z-[9999] min-w-[320px] max-w-md
      ${styles[type]}
    `}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <Icon 
              size={20} 
              className={`
                ${type === 'success' ? 'text-emerald-500' :
                  type === 'error' ? 'text-red-500' :
                  type === 'warning' ? 'text-amber-500' : 'text-blue-500'
                }
              `} 
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">{displayMessage}</p>
            
            {type === 'confirmation' && (
              <div className="flex gap-2 mt-3">
                <button
                  onClick={onConfirm}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  {confirmText}
                </button>
                <button
                  onClick={onCancel || handleClose}
                  className="px-3 py-1.5 bg-gray-300 hover:bg-gray-400 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  {cancelText}
                </button>
              </div>
            )}
          </div>

          {type !== 'confirmation' && (
            <button
              onClick={handleClose}
              className="flex-shrink-0 p-1 hover:bg-black/10 rounded-lg transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Toast;