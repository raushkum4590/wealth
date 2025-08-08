import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, RadialBarChart, RadialBar } from 'recharts';

const AllocationCharts = ({ allocation }) => {
  if (!allocation) return null;

  // Prepare data for pie charts
  const sectorData = Object.entries(allocation.bySector).map(([sector, data], index) => ({
    name: sector,
    value: data.percentage,
    amount: data.value,
    fill: `hsl(${(index * 45 + 200) % 360}, 70%, 55%)`
  }));

  const marketCapData = Object.entries(allocation.byMarketCap).map(([cap, data], index) => ({
    name: `${cap} Cap`,
    value: data.percentage,
    amount: data.value,
    fill: `hsl(${(index * 120 + 10) % 360}, 65%, 50%)`
  }));

  // Modern gradient colors
  const COLORS = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f97316', 
    '#10b981', '#06b6d4', '#84cc16', '#f59e0b'
  ];

  const GRADIENTS = [
    'url(#colorGradient1)', 'url(#colorGradient2)', 'url(#colorGradient3)', 
    'url(#colorGradient4)', 'url(#colorGradient5)', 'url(#colorGradient6)',
    'url(#colorGradient7)', 'url(#colorGradient8)'
  ];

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
        <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
          <div className="flex items-center mb-2">
            <div 
              className="w-4 h-4 rounded-full mr-3 shadow-sm"
              style={{ backgroundColor: data.fill || payload[0].color }}
            />
            <p className="font-semibold text-gray-900 dark:text-white text-lg">{data.name}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium">Value:</span> {formatCurrency(data.amount)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium">Percentage:</span> {data.value.toFixed(1)}%
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (percent < 0.05) return null; // Don't show labels for slices smaller than 5%

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="font-medium text-sm drop-shadow-lg"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 backdrop-blur-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Portfolio Allocation
        </h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs text-gray-500 dark:text-gray-400">Live Data</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Sector Allocation - Modern Donut Chart */}
        <div className="group">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl">
            <h4 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6 text-center flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-blue-500 mr-3"></div>
              Sector Distribution
            </h4>
            
            <div className="relative h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <defs>
                    {COLORS.map((color, index) => (
                      <radialGradient key={index} id={`colorGradient${index + 1}`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor={color} stopOpacity={0.8}/>
                        <stop offset="100%" stopColor={color} stopOpacity={1}/>
                      </radialGradient>
                    ))}
                  </defs>
                  <Pie
                    data={sectorData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={CustomLabel}
                    outerRadius={100}
                    innerRadius={40}
                    fill="#8884d8"
                    dataKey="value"
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth={2}
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {sectorData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]}
                        className="hover:opacity-80 transition-opacity duration-200"
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Center Statistics */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">
                    {sectorData.length}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Sectors
                  </div>
                </div>
              </div>
            </div>
            
            {/* Modern Legend */}
            <div className="mt-6 grid grid-cols-1 gap-2">
              {sectorData.map((entry, index) => (
                <div key={entry.name} className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm hover:bg-white/70 dark:hover:bg-gray-700/70 transition-all duration-200">
                  <div className="flex items-center">
                    <div 
                      className="w-4 h-4 rounded-full mr-3 shadow-sm"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{entry.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900 dark:text-white">
                      {entry.value.toFixed(1)}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {formatCurrency(entry.amount)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Market Cap Allocation - Modern Radial Bar Chart */}
        <div className="group">
          <div className="bg-gradient-to-br from-purple-50 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl">
            <h4 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6 text-center flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-purple-500 mr-3"></div>
              Market Cap Distribution
            </h4>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart 
                  cx="50%" 
                  cy="50%" 
                  innerRadius="20%" 
                  outerRadius="90%" 
                  data={marketCapData}
                  startAngle={90} 
                  endAngle={-270}
                >
                  <RadialBar 
                    dataKey="value" 
                    cornerRadius={10} 
                    fill="url(#colorGradient1)"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {marketCapData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </RadialBar>
                  <Tooltip content={<CustomTooltip />} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            
            {/* Market Cap Details with Progress Bars */}
            <div className="mt-6 space-y-4">
              {marketCapData.map((entry, index) => (
                <div key={entry.name} className="p-4 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <div 
                        className="w-4 h-4 rounded-full mr-3 shadow-sm"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{entry.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">
                        {entry.value.toFixed(1)}%
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {formatCurrency(entry.amount)}
                      </div>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: `${entry.value}%`,
                        background: `linear-gradient(90deg, ${COLORS[index % COLORS.length]}, ${COLORS[index % COLORS.length]}dd)`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllocationCharts;
