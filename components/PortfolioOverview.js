import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react';

const PortfolioOverview = ({ summary }) => {
  if (!summary) return null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (number) => {
    return new Intl.NumberFormat('en-IN').format(number);
  };

  const cards = [
    {
      title: 'Total Portfolio Value',
      value: formatCurrency(summary.totalValue),
      icon: <DollarSign className="w-8 h-8" />,
      bgColor: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Total Gain/Loss',
      value: formatCurrency(Math.abs(summary.totalGainLoss)),
      subValue: `${summary.totalGainLossPercent > 0 ? '+' : ''}${summary.totalGainLossPercent.toFixed(2)}%`,
      icon: summary.totalGainLoss >= 0 ? 
        <TrendingUp className="w-8 h-8" /> : 
        <TrendingDown className="w-8 h-8" />,
      bgColor: summary.totalGainLoss >= 0 ? 'bg-green-500' : 'bg-red-500',
      textColor: summary.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'
    },
    {
      title: 'Total Invested',
      value: formatCurrency(summary.totalInvested),
      icon: <PieChart className="w-8 h-8" />,
      bgColor: 'bg-purple-500',
      textColor: 'text-purple-600'
    },
    {
      title: 'Diversification Score',
      value: `${summary.diversificationScore}/10`,
      subValue: summary.riskLevel,
      icon: <PieChart className="w-8 h-8" />,
      bgColor: 'bg-orange-500',
      textColor: 'text-orange-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
        >
          {/* Background gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br ${card.bgColor.replace('bg-', 'from-')} to-transparent opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
          
          {/* Content */}
          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
                  {card.title}
                </p>
                <p className={`text-3xl font-bold ${card.textColor} dark:text-white mb-1 transition-colors duration-200`}>
                  {card.value}
                </p>
                {card.subValue && (
                  <div className="flex items-center">
                    <p className={`text-sm font-semibold ${card.textColor} flex items-center`}>
                      {card.subValue}
                    </p>
                  </div>
                )}
              </div>
              
              {/* Modern icon with gradient background */}
              <div className={`${card.bgColor} p-4 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {card.icon}
              </div>
            </div>
            
            {/* Progress bar for visual enhancement */}
            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1 overflow-hidden">
              <div 
                className={`h-1 rounded-full ${card.bgColor} transition-all duration-1000 ease-out`}
                style={{ 
                  width: index === 1 ? `${Math.abs(summary.totalGainLossPercent)}%` : 
                         index === 3 ? `${(summary.diversificationScore / 10) * 100}%` : '100%' 
                }}
              />
            </div>
          </div>
          
          {/* Hover effect border */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-gray-200 dark:group-hover:border-gray-600 rounded-2xl transition-colors duration-300 pointer-events-none"></div>
        </div>
      ))}
    </div>
  );
};

export default PortfolioOverview;
