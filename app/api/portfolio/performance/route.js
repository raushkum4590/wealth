import { performanceData } from '../../../../data/portfolioData';

export async function GET() {
  try {
    // Add slight variations to the latest data point for real-time feel
    const timelineWithVariation = [...performanceData.timeline];
    const lastDataPoint = timelineWithVariation[timelineWithVariation.length - 1];
    
    // Add small random variations to current values
    const portfolioVariation = (Math.random() - 0.5) * 0.01; // ±0.5% variation
    const niftyVariation = (Math.random() - 0.5) * 0.008; // ±0.4% variation
    const goldVariation = (Math.random() - 0.5) * 0.006; // ±0.3% variation

    timelineWithVariation[timelineWithVariation.length - 1] = {
      ...lastDataPoint,
      portfolio: parseFloat((lastDataPoint.portfolio * (1 + portfolioVariation)).toFixed(2)),
      nifty50: parseFloat((lastDataPoint.nifty50 * (1 + niftyVariation)).toFixed(2)),
      gold: parseFloat((lastDataPoint.gold * (1 + goldVariation)).toFixed(2))
    };

    const performanceResponse = {
      timeline: timelineWithVariation,
      returns: performanceData.returns
    };

    return Response.json(performanceResponse, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('Error fetching portfolio performance:', error);
    return Response.json(
      { error: 'Failed to fetch portfolio performance' },
      { status: 500 }
    );
  }
}
