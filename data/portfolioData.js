// Sample portfolio data for WealthManager.online
export const portfolioHoldings = [
  {
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    quantity: 50,
    avgPrice: 2450.00,
    currentPrice: 2680.50,
    sector: "Energy",
    marketCap: "Large",
    value: 134025.00,
    gainLoss: 11525.00,
    gainLossPercent: 9.4
  },
  {
    symbol: "INFY",
    name: "Infosys Limited",
    quantity: 100,
    avgPrice: 1800.00,
    currentPrice: 2010.75,
    sector: "Technology",
    marketCap: "Large",
    value: 201075.00,
    gainLoss: 21075.00,
    gainLossPercent: 11.7
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services",
    quantity: 75,
    avgPrice: 3200.00,
    currentPrice: 3850.25,
    sector: "Technology",
    marketCap: "Large",
    value: 288768.75,
    gainLoss: 48768.75,
    gainLossPercent: 20.3
  },
  {
    symbol: "HDFC",
    name: "HDFC Bank Limited",
    quantity: 120,
    avgPrice: 1650.00,
    currentPrice: 1615.30,
    sector: "Banking",
    marketCap: "Large",
    value: 193836.00,
    gainLoss: -4164.00,
    gainLossPercent: -2.1
  },
  {
    symbol: "ICICIBANK",
    name: "ICICI Bank Limited",
    quantity: 90,
    avgPrice: 950.00,
    currentPrice: 1125.40,
    sector: "Banking",
    marketCap: "Large",
    value: 101286.00,
    gainLoss: 15786.00,
    gainLossPercent: 18.5
  },
  {
    symbol: "HCLTECH",
    name: "HCL Technologies Limited",
    quantity: 60,
    avgPrice: 1450.00,
    currentPrice: 1680.75,
    sector: "Technology",
    marketCap: "Large",
    value: 100845.00,
    gainLoss: 13845.00,
    gainLossPercent: 15.9
  },
  {
    symbol: "BHARTIARTL",
    name: "Bharti Airtel Limited",
    quantity: 200,
    avgPrice: 850.00,
    currentPrice: 945.20,
    sector: "Telecommunications",
    marketCap: "Large",
    value: 189040.00,
    gainLoss: 19040.00,
    gainLossPercent: 11.2
  },
  {
    symbol: "SUNPHARMA",
    name: "Sun Pharmaceutical Industries",
    quantity: 80,
    avgPrice: 1100.00,
    currentPrice: 1285.60,
    sector: "Healthcare",
    marketCap: "Large",
    value: 102848.00,
    gainLoss: 14848.00,
    gainLossPercent: 16.9
  },
  {
    symbol: "MARUTI",
    name: "Maruti Suzuki India Limited",
    quantity: 25,
    avgPrice: 9500.00,
    currentPrice: 11250.75,
    sector: "Automotive",
    marketCap: "Large",
    value: 281268.75,
    gainLoss: 43768.75,
    gainLossPercent: 18.4
  },
  {
    symbol: "ASIANPAINT",
    name: "Asian Paints Limited",
    quantity: 40,
    avgPrice: 3200.00,
    currentPrice: 2980.50,
    sector: "Consumer Goods",
    marketCap: "Large",
    value: 119220.00,
    gainLoss: -8780.00,
    gainLossPercent: -6.9
  },
  {
    symbol: "WIPRO",
    name: "Wipro Limited",
    quantity: 150,
    avgPrice: 420.00,
    currentPrice: 485.30,
    sector: "Technology",
    marketCap: "Mid",
    value: 72795.00,
    gainLoss: 9795.00,
    gainLossPercent: 15.6
  },
  {
    symbol: "ADANIPORTS",
    name: "Adani Ports and SEZ Limited",
    quantity: 100,
    avgPrice: 750.00,
    currentPrice: 820.40,
    sector: "Infrastructure",
    marketCap: "Large",
    value: 82040.00,
    gainLoss: 7040.00,
    gainLossPercent: 9.4
  }
];

// Performance timeline data
export const performanceData = {
  timeline: [
    {
      date: "2024-01-01",
      portfolio: 1650000,
      nifty50: 21000,
      gold: 62000
    },
    {
      date: "2024-02-01",
      portfolio: 1680000,
      nifty50: 21500,
      gold: 63200
    },
    {
      date: "2024-03-01",
      portfolio: 1720000,
      nifty50: 22100,
      gold: 64500
    },
    {
      date: "2024-04-01",
      portfolio: 1780000,
      nifty50: 22800,
      gold: 66000
    },
    {
      date: "2024-05-01",
      portfolio: 1850000,
      nifty50: 23200,
      gold: 67500
    },
    {
      date: "2024-06-01",
      portfolio: 1900000,
      nifty50: 23500,
      gold: 68000
    },
    {
      date: "2024-07-01",
      portfolio: 1920000,
      nifty50: 24100,
      gold: 69200
    },
    {
      date: "2024-08-01",
      portfolio: 1965166.5,
      nifty50: 24800,
      gold: 70500
    }
  ],
  returns: {
    portfolio: { "1month": 2.3, "3months": 8.1, "1year": 19.1 },
    nifty50: { "1month": 1.8, "3months": 6.2, "1year": 18.1 },
    gold: { "1month": -0.5, "3months": 4.1, "1year": 13.7 }
  }
};

// Utility functions for calculations
export function calculatePortfolioSummary(holdings) {
  const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0);
  const totalInvested = holdings.reduce((sum, holding) => sum + (holding.avgPrice * holding.quantity), 0);
  const totalGainLoss = totalValue - totalInvested;
  const totalGainLossPercent = ((totalGainLoss / totalInvested) * 100);

  // Find top and worst performers
  const topPerformer = holdings.reduce((prev, current) => 
    (prev.gainLossPercent > current.gainLossPercent) ? prev : current
  );
  
  const worstPerformer = holdings.reduce((prev, current) => 
    (prev.gainLossPercent < current.gainLossPercent) ? prev : current
  );

  // Calculate diversification score (simple metric based on sector distribution)
  const sectorDistribution = calculateSectorAllocation(holdings);
  const sectorCount = Object.keys(sectorDistribution.bySector).length;
  const diversificationScore = Math.min(10, sectorCount * 1.2 + 2);

  // Determine risk level based on portfolio composition
  const riskLevel = totalGainLossPercent > 15 ? "Aggressive" : 
                   totalGainLossPercent > 8 ? "Moderate" : "Conservative";

  return {
    totalValue: parseFloat(totalValue.toFixed(2)),
    totalInvested: parseFloat(totalInvested.toFixed(2)),
    totalGainLoss: parseFloat(totalGainLoss.toFixed(2)),
    totalGainLossPercent: parseFloat(totalGainLossPercent.toFixed(2)),
    topPerformer: {
      symbol: topPerformer.symbol,
      name: topPerformer.name,
      gainPercent: topPerformer.gainLossPercent
    },
    worstPerformer: {
      symbol: worstPerformer.symbol,
      name: worstPerformer.name,
      gainPercent: worstPerformer.gainLossPercent
    },
    diversificationScore: parseFloat(diversificationScore.toFixed(1)),
    riskLevel
  };
}

export function calculateSectorAllocation(holdings) {
  const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0);
  
  // Calculate by sector
  const bySector = holdings.reduce((acc, holding) => {
    if (!acc[holding.sector]) {
      acc[holding.sector] = { value: 0, percentage: 0 };
    }
    acc[holding.sector].value += holding.value;
    return acc;
  }, {});

  // Calculate percentages for sectors
  Object.keys(bySector).forEach(sector => {
    bySector[sector].percentage = parseFloat(((bySector[sector].value / totalValue) * 100).toFixed(1));
    bySector[sector].value = parseFloat(bySector[sector].value.toFixed(2));
  });

  // Calculate by market cap
  const byMarketCap = holdings.reduce((acc, holding) => {
    if (!acc[holding.marketCap]) {
      acc[holding.marketCap] = { value: 0, percentage: 0 };
    }
    acc[holding.marketCap].value += holding.value;
    return acc;
  }, {});

  // Calculate percentages for market cap
  Object.keys(byMarketCap).forEach(cap => {
    byMarketCap[cap].percentage = parseFloat(((byMarketCap[cap].value / totalValue) * 100).toFixed(1));
    byMarketCap[cap].value = parseFloat(byMarketCap[cap].value.toFixed(2));
  });

  return {
    bySector,
    byMarketCap
  };
}
