import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart, ReferenceLine } from 'recharts';
import { format, parseISO } from 'date-fns';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

const PerformanceChart = ({ performance }) => {
  if (!performance) return null;

  // Format data for the chart
  const chartData = performance.timeline.map(item => ({
    ...item,
    date: format(parseISO(item.date), 'MMM yyyy'),
    formattedDate: format(parseISO(item.date), 'dd MMM yyyy'),
    portfolioNormalized: ((item.portfolio / performance.timeline[0].portfolio) * 100) - 100,
    niftyNormalized: ((item.nifty50 / performance.timeline[0].nifty50) * 100) - 100,
    goldNormalized: ((item.gold / performance.timeline[0].gold) * 100) - 100
  }));

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm min-w-[250px]">
          <div className="flex items-center mb-3 pb-3 border-b border-gray-100 dark:border-gray-700">
            <Activity className="w-4 h-4 mr-2 text-blue-500" />
            <p className="font-bold text-gray-900 dark:text-white text-lg">{data.formattedDate}</p>
          </div>
          <div className="space-y-3">
            {payload.map((entry, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-3 shadow-sm"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {entry.name}:
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {entry.dataKey === 'portfolio' ? formatCurrency(entry.value) : 
                     entry.dataKey.includes('Normalized') ? `${entry.value > 0 ? '+' : ''}${entry.value.toFixed(1)}%` :
                     entry.name === 'Nifty 50' ? entry.value.toLocaleString() :
                     `₹${entry.value.toLocaleString()}/oz`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  const getReturnColor = (value) => {
    return value >= 0 ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 backdrop-blur-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          Performance Analytics
        </h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs text-gray-500 dark:text-gray-400">Real-time</span>
        </div>
      </div>
      
      {/* Performance Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {[
          { 
            label: 'Portfolio', 
            data: performance.returns.portfolio, 
            gradient: 'from-blue-500 to-purple-600',
            icon: TrendingUp
          },
          { 
            label: 'Nifty 50', 
            data: performance.returns.nifty50, 
            gradient: 'from-green-500 to-teal-600',
            icon: Activity
          },
          { 
            label: 'Gold', 
            data: performance.returns.gold, 
            gradient: 'from-yellow-500 to-orange-600',
            icon: TrendingUp
          }
        ].map((item) => (
          <div 
            key={item.label}
            className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-gray-900 dark:text-white flex items-center">
                  <item.icon className={`w-4 h-4 mr-2 bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`} />
                  {item.label}
                </h4>
                <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${item.gradient} opacity-20`}></div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {Object.entries(item.data).map(([period, value]) => (
                  <div key={period} className="text-center p-2 bg-white/50 dark:bg-gray-600/30 rounded-lg backdrop-blur-sm">
                    <div className="text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                      {period === '1month' ? '1M' : period === '3months' ? '3M' : '1Y'}
                    </div>
                    <div className={`font-bold text-sm ${getReturnColor(value)}`}>
                      {value > 0 ? '+' : ''}{value}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modern Performance Chart */}
      <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            Normalized Returns Comparison
          </h4>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Base: Jan 2024 = 0%
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
                </linearGradient>
                <linearGradient id="niftyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.05}/>
                </linearGradient>
                <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12, fill: '#6b7280' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#6b7280' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `${value > 0 ? '+' : ''}${value.toFixed(0)}%`}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={0} stroke="#9ca3af" strokeDasharray="2 2" />
              
              <Area
                type="monotone"
                dataKey="portfolioNormalized"
                stroke="#3b82f6"
                strokeWidth={3}
                fill="url(#portfolioGradient)"
                name="Portfolio"
                dot={{ fill: '#3b82f6', r: 4, strokeWidth: 2, stroke: '#ffffff' }}
                activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2, fill: '#ffffff' }}
              />
              <Area
                type="monotone"
                dataKey="niftyNormalized"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#niftyGradient)"
                name="Nifty 50"
                dot={{ fill: '#10b981', r: 3 }}
                activeDot={{ r: 5, stroke: '#10b981', strokeWidth: 2, fill: '#ffffff' }}
              />
              <Area
                type="monotone"
                dataKey="goldNormalized"
                stroke="#f59e0b"
                strokeWidth={2}
                fill="url(#goldGradient)"
                name="Gold"
                dot={{ fill: '#f59e0b', r: 3 }}
                activeDot={{ r: 5, stroke: '#f59e0b', strokeWidth: 2, fill: '#ffffff' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Enhanced Legend with Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: 'Portfolio', color: '#3b82f6', current: chartData[chartData.length - 1]?.portfolioNormalized || 0 },
          { name: 'Nifty 50', color: '#10b981', current: chartData[chartData.length - 1]?.niftyNormalized || 0 },
          { name: 'Gold', color: '#f59e0b', current: chartData[chartData.length - 1]?.goldNormalized || 0 }
        ].map((item, index) => (
          <div key={item.name} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
            <div className="flex items-center">
              <div 
                className="w-4 h-1 rounded-full mr-3"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{item.name}</span>
            </div>
            <div className="text-right">
              <div className={`text-sm font-bold ${getReturnColor(item.current)}`}>
                {item.current > 0 ? '+' : ''}{item.current.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-400">Current</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerformanceChart;
