// src/components/UI.jsx — small reusable UI pieces

export const Spinner = ({ size = 'md' }) => {
  const s = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-10 w-10' : 'h-7 w-7';
  return (
    <div className={`${s} border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin`} />
  );
};

export const Alert = ({ type = 'error', children }) => {
  const styles = {
    error:   'bg-red-50 border-red-200 text-red-700',
    success: 'bg-green-50 border-green-200 text-green-700',
    info:    'bg-blue-50 border-blue-200 text-blue-700',
  };
  return (
    <div className={`p-4 rounded-lg border text-sm font-medium ${styles[type]}`}>
      {children}
    </div>
  );
};

export const EmptyState = ({ icon = '📭', title, message, action }) => (
  <div className="text-center py-16">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="text-lg font-semibold text-gray-700 mb-1">{title}</h3>
    <p className="text-gray-500 text-sm mb-6">{message}</p>
    {action}
  </div>
);

export const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <Spinner size="lg" />
  </div>
);
