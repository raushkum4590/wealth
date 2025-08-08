const LoadingSpinner = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-indigo-900/20 flex items-center justify-center relative overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-gradient-to-br from-purple-400/10 to-pink-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-indigo-400/5 to-purple-600/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center">
        <div className="relative mb-8">
          {/* Outer rotating ring */}
          <div className="absolute inset-0 rounded-full animate-spin duration-3000 ease-linear">
            <div className="w-24 h-24 rounded-full border-4 border-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1">
              <div className="w-full h-full rounded-full bg-white dark:bg-gray-900"></div>
            </div>
          </div>
          
          {/* Middle pulsing ring */}
          <div className="absolute top-2 left-2 w-20 h-20 rounded-full bg-gradient-to-r from-purple-400/30 to-pink-400/30 animate-pulse"></div>
          
          {/* Inner spinner */}
          <div className="absolute top-4 left-4 w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 animate-spin duration-2000 ease-in-out flex items-center justify-center shadow-2xl">
            <div className="w-8 h-8 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 animate-pulse"></div>
            </div>
          </div>
        </div>
        
        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50 max-w-md mx-auto">
          <h2 className="text-3xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Loading Portfolio
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg font-medium">
            Fetching your investment analytics...
          </p>
          
          {/* Progress indicators with modern styling */}
          <div className="space-y-4">
            {[
              { name: 'Portfolio Summary', icon: '📊', delay: '0s' },
              { name: 'Holdings Data', icon: '💼', delay: '0.5s' },
              { name: 'Performance Metrics', icon: '📈', delay: '1s' },
              { name: 'Allocation Analysis', icon: '🎯', delay: '1.5s' }
            ].map((item, index) => (
              <div key={item.name} className="flex items-center justify-between p-4 bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-2xl border border-gray-200/30 dark:border-gray-600/30">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{item.icon}</span>
                  <span className="font-semibold text-gray-700 dark:text-gray-300">{item.name}</span>
                </div>
                <div className={`w-4 h-4 rounded-full ${
                  index < 2 ? 'bg-gradient-to-r from-green-400 to-green-600 shadow-lg shadow-green-500/25' : 
                  index < 3 ? 'bg-gradient-to-r from-blue-400 to-blue-600 animate-pulse shadow-lg shadow-blue-500/25' : 
                  'bg-gray-300 dark:bg-gray-600'
                }`} style={{ animationDelay: item.delay }}></div>
              </div>
            ))}
          </div>

          {/* Loading bar */}
          <div className="mt-8">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full animate-pulse shadow-lg"></div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center font-medium">
              Preparing your dashboard...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
