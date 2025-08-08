'use client';

import { useState, useEffect } from 'react';
import PortfolioOverview from '../components/PortfolioOverview';
import AllocationCharts from '../components/AllocationCharts';
import HoldingsTable from '../components/HoldingsTable';
import PerformanceChart from '../components/PerformanceChart';
import TopPerformers from '../components/TopPerformers';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function Home() {
  const [portfolioData, setPortfolioData] = useState({
    summary: null,
    holdings: [],
    allocation: null,
    performance: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchPortfolioData = async () => {
    try {
      setError(null);
      const [summaryRes, holdingsRes, allocationRes, performanceRes] = await Promise.all([
        fetch('/api/portfolio/summary'),
        fetch('/api/portfolio/holdings'),
        fetch('/api/portfolio/allocation'),
        fetch('/api/portfolio/performance')
      ]);

      if (!summaryRes.ok || !holdingsRes.ok || !allocationRes.ok || !performanceRes.ok) {
        throw new Error('Failed to fetch portfolio data');
      }

      const [summary, holdings, allocation, performance] = await Promise.all([
        summaryRes.json(),
        holdingsRes.json(),
        allocationRes.json(),
        performanceRes.json()
      ]);

      setPortfolioData({
        summary,
        holdings,
        allocation,
        performance
      });
      setLastUpdate(new Date());
    } catch (err) {
      setError(err.message);
      console.error('Error fetching portfolio data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolioData();
    
    // Auto-refresh every 30 seconds for real-time feel
    const interval = setInterval(fetchPortfolioData, 30000);
    
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchPortfolioData} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-100/70 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-900 relative overflow-hidden">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-to-br from-purple-400/10 to-pink-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-gradient-to-br from-indigo-400/5 to-purple-600/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Dot Pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.08'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
          }}
        ></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 overflow-x-hidden">
        {/* Modern Header */}
        <div className="mb-16">
          <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="mb-8 lg:mb-0">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center mr-6 shadow-2xl">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-5xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent leading-tight">
                      WealthManager
                    </h1>
                    <p className="text-blue-600 dark:text-blue-400 font-bold text-lg">.online</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-xl max-w-lg leading-relaxed font-medium">
                  Advanced portfolio analytics with real-time insights for the Indian stock market
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="flex items-center bg-gradient-to-r from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/30 backdrop-blur-xl rounded-2xl px-6 py-3 shadow-lg border border-green-200/50 dark:border-green-700/50">
                  <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse mr-4 shadow-lg shadow-green-500/25"></div>
                  <span className="text-sm font-bold text-green-700 dark:text-green-300 uppercase tracking-wider">
                    Live Market Data
                  </span>
                </div>
                
                <button
                  onClick={fetchPortfolioData}
                  className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <span className="relative z-10 flex items-center text-base">
                    <svg className="w-5 h-5 mr-3 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Refresh Data
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                
                {lastUpdate && (
                  <div className="text-sm text-gray-600 dark:text-gray-300 bg-white/70 dark:bg-gray-700/70 backdrop-blur-xl rounded-2xl px-4 py-3 border border-gray-200/50 dark:border-gray-600/50 shadow-lg">
                    <span className="font-bold">Updated:</span> 
                    <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{lastUpdate.toLocaleTimeString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Overview Cards */}
        <div className="mb-16">
          <PortfolioOverview summary={portfolioData.summary} />
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 2xl:grid-cols-3 gap-8 mb-16">
          <div className="2xl:col-span-2 space-y-6">
            <AllocationCharts allocation={portfolioData.allocation} />
          </div>
          <div className="2xl:col-span-1 space-y-6">
            <TopPerformers 
              summary={portfolioData.summary} 
              holdings={portfolioData.holdings} 
            />
          </div>
        </div>

        {/* Performance Chart */}
        <div className="mb-16">
          <PerformanceChart performance={portfolioData.performance} />
        </div>

        {/* Holdings Table */}
        <div className="mb-12 w-full">
          <HoldingsTable holdings={portfolioData.holdings} />
        </div>
      </div>
    </div>
  );
}
