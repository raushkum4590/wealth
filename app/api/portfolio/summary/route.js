import { portfolioHoldings, calculatePortfolioSummary } from '../../../../data/portfolioData';

export async function GET() {
  try {
    // Add small price variations for real-time simulation
    const liveHoldings = portfolioHoldings.map(holding => {
      const priceVariation = (Math.random() - 0.5) * 0.02; // ±1% variation
      const newCurrentPrice = holding.currentPrice * (1 + priceVariation);
      const newValue = newCurrentPrice * holding.quantity;
      const newGainLoss = newValue - (holding.avgPrice * holding.quantity);
      const newGainLossPercent = (newGainLoss / (holding.avgPrice * holding.quantity)) * 100;

      return {
        ...holding,
        currentPrice: parseFloat(newCurrentPrice.toFixed(2)),
        value: parseFloat(newValue.toFixed(2)),
        gainLoss: parseFloat(newGainLoss.toFixed(2)),
        gainLossPercent: parseFloat(newGainLossPercent.toFixed(2))
      };
    });

    const summary = calculatePortfolioSummary(liveHoldings);

    return Response.json(summary, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('Error fetching portfolio summary:', error);
    return Response.json(
      { error: 'Failed to fetch portfolio summary' },
      { status: 500 }
    );
  }
}
