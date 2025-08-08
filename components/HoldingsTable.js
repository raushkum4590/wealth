import { useState, useMemo } from 'react';
import { Search, ArrowUpDown, TrendingUp, TrendingDown } from 'lucide-react';

const HoldingsTable = ({ holdings }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'value', direction: 'desc' });

  const filteredAndSortedHoldings = useMemo(() => {
    if (!holdings) return [];

    // Filter holdings based on search term
    let filtered = holdings.filter(holding =>
      holding.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      holding.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      holding.sector.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort holdings
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        // Handle string sorting for name and symbol
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [holdings, searchTerm, sortConfig]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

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

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    }
    return sortConfig.direction === 'asc' ? 
      <TrendingUp className="w-4 h-4 text-blue-500" /> :
      <TrendingDown className="w-4 h-4 text-blue-500" />;
  };

  if (!holdings || holdings.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Holdings
        </h3>
        <p className="text-gray-500 dark:text-gray-400">No holdings data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h3 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-2">
            Portfolio Holdings
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {filteredAndSortedHoldings.length} stocks • Click to sort columns
          </p>
        </div>
        
        {/* Modern Search Input */}
        <div className="relative mt-4 sm:mt-0">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by symbol, name, or sector..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 pr-4 py-3 w-full sm:w-80 bg-white/70 dark:bg-gray-700/70 backdrop-blur-xl border border-gray-200/50 dark:border-gray-600/50 rounded-2xl 
                     text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                     focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none
                     shadow-lg hover:shadow-xl transition-all duration-200"
          />
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block">
        <div className="overflow-x-auto rounded-2xl bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm border border-gray-200/30 dark:border-gray-600/30 shadow-xl">
          <div className="min-w-[1200px]">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50/80 to-white/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm">
                  {[
                    { key: 'symbol', label: 'Stock', width: 'w-44' },
                    { key: 'name', label: 'Company', width: 'w-48' },
                    { key: 'quantity', label: 'Quantity', width: 'w-24' },
                    { key: 'avgPrice', label: 'Avg Price', width: 'w-28' },
                    { key: 'currentPrice', label: 'Current', width: 'w-28' },
                    { key: 'value', label: 'Value', width: 'w-32' },
                    { key: 'gainLoss', label: 'Gain/Loss', width: 'w-32' },
                    { key: 'gainLossPercent', label: 'Return %', width: 'w-28' }
                  ].map(({ key, label, width }) => (
                    <th
                      key={key}
                      className={`${width} text-left py-4 px-4 font-bold text-gray-800 dark:text-gray-200 
                               cursor-pointer hover:bg-white/50 dark:hover:bg-gray-600/50 transition-colors duration-200 group`}
                      onClick={() => handleSort(key)}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-xs uppercase tracking-wider font-black">{label}</span>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          {getSortIcon(key)}
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/30 dark:divide-gray-600/30">
                {filteredAndSortedHoldings.map((holding, index) => (
                  <tr 
                    key={holding.symbol}
                    className="hover:bg-white/30 dark:hover:bg-gray-600/30 transition-all duration-200 group"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs mr-3 shadow-lg">
                          {holding.symbol.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 dark:text-white text-sm">
                            {holding.symbol}
                          </div>
                          <div className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full inline-block mt-1">
                            {holding.sector}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-gray-900 dark:text-white font-semibold text-sm leading-tight">
                        {holding.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center mt-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                        {holding.marketCap} Cap
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-900 dark:text-white font-semibold text-sm text-right">
                      {formatNumber(holding.quantity)}
                    </td>
                    <td className="py-4 px-4 text-gray-900 dark:text-white font-semibold text-sm text-right">
                      {formatCurrency(holding.avgPrice)}
                    </td>
                    <td className="py-4 px-4 text-gray-900 dark:text-white font-semibold text-sm text-right">
                      {formatCurrency(holding.currentPrice)}
                    </td>
                    <td className="py-4 px-4 font-bold text-gray-900 dark:text-white text-sm text-right">
                      {formatCurrency(holding.value)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className={`font-bold text-sm ${
                        holding.gainLoss >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {holding.gainLoss >= 0 ? '+' : ''}{formatCurrency(holding.gainLoss)}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className={`font-bold flex items-center justify-end text-sm ${
                        holding.gainLossPercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {holding.gainLossPercent >= 0 ? 
                          <TrendingUp className="w-4 h-4 mr-1" /> : 
                          <TrendingDown className="w-4 h-4 mr-1" />
                        }
                        {holding.gainLossPercent >= 0 ? '+' : ''}{holding.gainLossPercent.toFixed(2)}%
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {filteredAndSortedHoldings.map((holding) => (
          <div 
            key={holding.symbol}
            className="group bg-white/70 dark:bg-gray-700/70 backdrop-blur-xl border border-gray-200/50 dark:border-gray-600/50 rounded-2xl p-6 
                     hover:shadow-2xl hover:bg-white/90 dark:hover:bg-gray-700/90 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {holding.symbol.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-xl">
                    {holding.symbol}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {holding.name}
                  </p>
                  <div className="flex items-center mt-2">
                    <span className="text-xs bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full mr-2">
                      {holding.sector}
                    </span>
                    <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">
                      {holding.marketCap} Cap
                    </span>
                  </div>
                </div>
              </div>
              <div className={`text-right ${
                holding.gainLossPercent >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                <div className="font-bold flex items-center text-xl mb-1">
                  {holding.gainLossPercent >= 0 ? 
                    <TrendingUp className="w-5 h-5 mr-1" /> : 
                    <TrendingDown className="w-5 h-5 mr-1" />
                  }
                  {holding.gainLossPercent >= 0 ? '+' : ''}{holding.gainLossPercent.toFixed(2)}%
                </div>
                <div className="text-sm font-semibold">
                  {holding.gainLoss >= 0 ? '+' : ''}{formatCurrency(holding.gainLoss)}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-600/50 rounded-xl p-3">
                <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-medium">Quantity</span>
                <div className="text-base font-bold text-gray-900 dark:text-white mt-1">
                  {formatNumber(holding.quantity)}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-600/50 rounded-xl p-3">
                <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-medium">Value</span>
                <div className="text-base font-bold text-gray-900 dark:text-white mt-1">
                  {formatCurrency(holding.value)}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-600/50 rounded-xl p-3">
                <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-medium">Avg Price</span>
                <div className="text-base font-bold text-gray-900 dark:text-white mt-1">
                  {formatCurrency(holding.avgPrice)}
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-600/50 rounded-xl p-3">
                <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-medium">Current</span>
                <div className="text-base font-bold text-gray-900 dark:text-white mt-1">
                  {formatCurrency(holding.currentPrice)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAndSortedHoldings.length === 0 && searchTerm && (
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">
            No holdings found matching "{searchTerm}"
          </p>
        </div>
      )}
    </div>
  );
};

export default HoldingsTable;
