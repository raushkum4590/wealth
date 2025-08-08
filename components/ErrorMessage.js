import { AlertTriangle, RefreshCw, Wifi, Clock, HelpCircle } from 'lucide-react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-pink-50 dark:from-gray-900 dark:via-red-900/20 dark:to-orange-900/20 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-br from-red-400/10 to-orange-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-gradient-to-br from-orange-400/10 to-pink-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-lg w-full">
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-10 text-center border border-white/20 dark:border-gray-700/50">
          {/* Error Icon with Animation */}
          <div className="mx-auto flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/40 rounded-full mb-6 relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 animate-ping"></div>
            <AlertTriangle className="w-10 h-10 text-red-500 relative z-10 animate-bounce" />
          </div>
          
          {/* Error Title */}
          <h2 className="text-4xl font-black bg-gradient-to-r from-red-600 via-orange-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Oops! Something went wrong
          </h2>
          
          {/* Error Message */}
          <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg font-medium leading-relaxed">
            {message || 'We encountered an issue while loading your portfolio data. Don\'t worry, we\'re here to help!'}
          </p>
          
          {/* Retry Button with Enhanced Styling */}
          <button
            onClick={onRetry}
            className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 focus:outline-none focus:ring-4 focus:ring-red-500/50 mb-8"
          >
            <RefreshCw className="w-5 h-5 mr-3 group-hover:rotate-180 transition-transform duration-500" />
            Try Again
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          
          {/* Troubleshooting Section with Modern Cards */}
          <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/30 dark:border-gray-600/30">
            <div className="flex items-center justify-center mb-4">
              <HelpCircle className="w-6 h-6 text-gray-500 dark:text-gray-400 mr-2" />
              <p className="text-lg font-bold text-gray-700 dark:text-gray-300">
                Quick Fixes
              </p>
            </div>
            
            <div className="grid gap-3">
              {[
                { icon: Wifi, text: 'Check your internet connection', color: 'blue' },
                { icon: RefreshCw, text: 'Refresh the page', color: 'green' },
                { icon: Clock, text: 'Wait a moment and try again', color: 'purple' }
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`flex items-center p-3 bg-white/50 dark:bg-gray-600/50 rounded-xl border border-gray-200/30 dark:border-gray-500/30 hover:bg-white/70 dark:hover:bg-gray-600/70 transition-all duration-200`}
                >
                  <div className={`w-8 h-8 bg-gradient-to-br from-${item.color}-400 to-${item.color}-600 rounded-lg flex items-center justify-center mr-3 shadow-lg`}>
                    <item.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200/30 dark:border-gray-600/30">
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                Still having trouble? The issue might be temporary - our team is always working to keep everything running smoothly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;
