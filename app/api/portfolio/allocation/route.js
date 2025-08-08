import { portfolioHoldings, calculateSectorAllocation } from '../../../../data/portfolioData';

export async function GET() {
  try {
    // Add small price variations for real-time simulation
    const liveHoldings = portfolioHoldings.map(holding => {
      const priceVariation = (Math.random() - 0.5) * 0.02;
      const newCurrentPrice = holding.currentPrice * (1 + priceVariation);
      const newValue = newCurrentPrice * holding.quantity;

      return {
        ...holding,
        currentPrice: parseFloat(newCurrentPrice.toFixed(2)),
        value: parseFloat(newValue.toFixed(2))
      };
    });

    const allocation = calculateSectorAllocation(liveHoldings);

    return Response.json(allocation, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('Error fetching portfolio allocation:', error);
    return Response.json(
      { error: 'Failed to fetch portfolio allocation' },
      { status: 500 }
    );
  }
}
