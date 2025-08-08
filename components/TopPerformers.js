import { TrendingUp, TrendingDown, Award, AlertTriangle, Shield, Target, Activity } from 'lucide-react';

const TopPerformers = ({ summary, holdings }) => {
  if (!summary || !holdings) return null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Get additional top performers
  const sortedByGain = holdings
    .filter(h => h.gainLossPercent !== summary.topPerformer.gainPercent)
    .sort((a, b) => b.gainLossPercent - a.gainLossPercent)
    .slice(0, 3);

  const sortedByLoss = holdings
    .filter(h => h.gainLossPercent !== summary.worstPerformer.gainPercent)
    .sort((a, b) => a.gainLossPercent - b.gainLossPercent)
    .slice(0, 2);

  const getRiskLevelIcon = (riskLevel) => {
    switch (riskLevel.toLowerCase()) {
      case 'conservative':
        return <Shield className="w-5 h-5 text-green-500" />;
      case 'moderate':
        return <Target className="w-5 h-5 text-yellow-500" />;
      case 'aggressive':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default:
        return <Target className="w-5 h-5 text-gray-500" />;
    }
  };

  const getRiskLevelColor = (riskLevel) => {
    switch (riskLevel.toLowerCase()) {
      case 'conservative':
        return 'text-green-600 bg-green-50 dark:bg-green-900/20';
      case 'moderate':
        return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20';
      case 'aggressive':
        return 'text-red-600 bg-red-50 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Portfolio Insights */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6 flex items-center">
          <Award className="w-7 h-7 mr-3 text-blue-500" />
          Portfolio Insights
        </h3>
        
        {/* Diversification Score */}
        <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/30 rounded-2xl border border-blue-200/30 dark:border-blue-700/30">
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-bold text-blue-800 dark:text-blue-300">
              Diversification Score
            </span>
            <div className="text-right">
              <span className="text-3xl font-black text-blue-600 dark:text-blue-400">
                {summary.diversificationScore}
              </span>
              <span className="text-blue-500 dark:text-blue-400 text-lg font-semibold">/10</span>
            </div>
          </div>
          <div className="relative w-full bg-blue-200 dark:bg-blue-800 rounded-full h-3 overflow-hidden shadow-inner">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out shadow-lg"
              style={{ width: `${(summary.diversificationScore / 10) * 100}%` }}
            >
              <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse"></div>
            </div>
          </div>
          <p className="text-sm text-blue-700 dark:text-blue-300 mt-2 font-medium">
            {summary.diversificationScore >= 8 ? '🎯 Excellent diversification across sectors' :
             summary.diversificationScore >= 6 ? '✅ Good sector distribution' :
             summary.diversificationScore >= 4 ? '⚠️ Moderate diversification' :
             '🔄 Consider broader diversification'}
          </p>
        </div>

        {/* Risk Level */}
        <div className={`p-6 rounded-2xl border-2 ${getRiskLevelColor(summary.riskLevel)}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {getRiskLevelIcon(summary.riskLevel)}
              <span className="ml-3 font-bold text-lg">Risk Assessment</span>
            </div>
            <div className="text-right">
              <span className="font-black text-2xl">{summary.riskLevel}</span>
              <p className="text-xs uppercase tracking-wider font-medium mt-1">Risk Level</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performer */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <div className="w-3 h-3 rounded-full bg-green-500 mr-3 animate-pulse"></div>
          Top Performer
          <TrendingUp className="w-6 h-6 ml-2 text-green-500" />
        </h4>
        
        <div className="relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/30 rounded-2xl p-6 border border-green-200/50 dark:border-green-700/50 mb-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/10 to-transparent rounded-full -mr-16 -mt-16"></div>
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg mr-3 shadow-lg">
                    {summary.topPerformer.symbol.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-black text-2xl text-green-800 dark:text-green-300">
                      {summary.topPerformer.symbol}
                    </h5>
                    <p className="text-sm font-medium text-green-600 dark:text-green-400">
                      {summary.topPerformer.name}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-green-600 flex items-center">
                  <TrendingUp className="w-8 h-8 mr-2" />
                  +{summary.topPerformer.gainPercent.toFixed(2)}%
                </div>
                <p className="text-green-600 text-sm font-semibold uppercase tracking-wider">Best Return</p>
              </div>
            </div>
          </div>
        </div>

        {/* Other Top Gainers */}
        {sortedByGain.length > 0 && (
          <div className="space-y-3">
            <h6 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-4 flex items-center">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-3"></div>
              Other Top Gainers
            </h6>
            {sortedByGain.slice(0, 3).map((holding, index) => (
              <div 
                key={holding.symbol}
                className="flex items-center justify-between p-4 bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl border border-gray-200/30 dark:border-gray-600/30 hover:bg-white/60 dark:hover:bg-gray-700/60 transition-all duration-200"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center text-white font-bold text-sm mr-3">
                    {index + 2}
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {holding.symbol}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-2 bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded-full">
                      {holding.sector}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-green-600 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    +{holding.gainLossPercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Worst Performer */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <div className="w-3 h-3 rounded-full bg-red-500 mr-3 animate-pulse"></div>
          Worst Performer
          <TrendingDown className="w-6 h-6 ml-2 text-red-500" />
        </h4>
        
        <div className="relative overflow-hidden bg-gradient-to-br from-red-50 to-rose-100 dark:from-red-900/20 dark:to-rose-900/30 rounded-2xl p-6 border border-red-200/50 dark:border-red-700/50 mb-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-400/10 to-transparent rounded-full -mr-16 -mt-16"></div>
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg mr-3 shadow-lg">
                    {summary.worstPerformer.symbol.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-black text-2xl text-red-800 dark:text-red-300">
                      {summary.worstPerformer.symbol}
                    </h5>
                    <p className="text-sm font-medium text-red-600 dark:text-red-400">
                      {summary.worstPerformer.name}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-red-600 flex items-center">
                  <TrendingDown className="w-8 h-8 mr-2" />
                  {summary.worstPerformer.gainPercent.toFixed(2)}%
                </div>
                <p className="text-red-600 text-sm font-semibold uppercase tracking-wider">Needs Attention</p>
              </div>
            </div>
          </div>
        </div>

        {/* Other Underperformers */}
        {sortedByLoss.length > 0 && (
          <div className="space-y-3">
            <h6 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-4 flex items-center">
              <div className="w-2 h-2 rounded-full bg-red-500 mr-3"></div>
              Other Underperformers
            </h6>
            {sortedByLoss.slice(0, 2).map((holding, index) => (
              <div 
                key={holding.symbol}
                className="flex items-center justify-between p-4 bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl border border-gray-200/30 dark:border-gray-600/30 hover:bg-white/60 dark:hover:bg-gray-700/60 transition-all duration-200"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-red-600 rounded-lg flex items-center justify-center text-white font-bold text-sm mr-3">
                    {index + 2}
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 dark:text-white">
                      {holding.symbol}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-2 bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded-full">
                      {holding.sector}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-red-600 flex items-center">
                    <TrendingDown className="w-4 h-4 mr-1" />
                    {holding.gainLossPercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <div className="w-3 h-3 rounded-full bg-blue-500 mr-3 animate-pulse"></div>
          Quick Stats
          <Activity className="w-6 h-6 ml-2 text-blue-500" />
        </h4>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/40 dark:to-gray-800/40 backdrop-blur-sm rounded-2xl border border-gray-200/30 dark:border-gray-600/30">
            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">Total Holdings</span>
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-black text-lg mr-3 shadow-lg">
                {holdings.length}
              </div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Stocks
              </span>
            </div>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/30 backdrop-blur-sm rounded-2xl border border-green-200/50 dark:border-green-700/50">
            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">Profitable Holdings</span>
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white font-black text-lg mr-3 shadow-lg">
                {holdings.filter(h => h.gainLossPercent > 0).length}
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-gradient-to-r from-red-50 to-rose-100 dark:from-red-900/20 dark:to-rose-900/30 backdrop-blur-sm rounded-2xl border border-red-200/50 dark:border-red-700/50">
            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">Loss-making Holdings</span>
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center text-white font-black text-lg mr-3 shadow-lg">
                {holdings.filter(h => h.gainLossPercent < 0).length}
              </div>
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
          </div>
          
          <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-900/30 rounded-2xl p-6 border border-purple-200/50 dark:border-purple-700/50">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full -mr-12 -mt-12"></div>
            <div className="relative flex justify-between items-center">
              <span className="text-lg font-bold text-gray-700 dark:text-gray-300">Success Rate</span>
              <div className="text-right">
                <div className="text-3xl font-black text-purple-600 mb-1">
                  {((holdings.filter(h => h.gainLossPercent > 0).length / holdings.length) * 100).toFixed(1)}%
                </div>
                <p className="text-purple-600 text-sm font-semibold uppercase tracking-wider">Win Rate</p>
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="mt-4">
              <div className="w-full bg-purple-200 dark:bg-purple-800/30 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-purple-600 h-full rounded-full transition-all duration-1000 ease-out shadow-lg"
                  style={{
                    width: `${((holdings.filter(h => h.gainLossPercent > 0).length / holdings.length) * 100)}%`
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopPerformers;
