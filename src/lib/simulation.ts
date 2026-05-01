
/**
 * Monte Carlo Simulation Utility
 * Simulates future price paths using Geometric Brownian Motion
 * S(t) = S(0) * exp((mu - 0.5 * sigma^2) * t + sigma * sqrt(t) * Z)
 */

export interface SimulationResult {
  percentiles: {
    p10: number[]; // Safe (10th percentile)
    p50: number[]; // Median (50th percentile)
    p90: number[]; // Aggressive (90th percentile)
  };
  finalValues: number[];
}

export function runMonteCarlo(
  initialCapital: number,
  monthlyContribution: number,
  years: number,
  expectedReturn: number, // e.g. 0.08 for 8%
  volatility: number,     // e.g. 0.15 for 15%
  simulations: number = 1000
): SimulationResult {
  const months = years * 12;
  const dt = 1 / 12;
  const results: number[][] = [];

  for (let s = 0; s < simulations; s++) {
    let currentVal = initialCapital;
    const path: number[] = [currentVal];

    for (let m = 1; m <= months; m++) {
      // Brownian bit
      const drift = (expectedReturn - 0.5 * Math.pow(volatility, 2)) * dt;
      const shock = volatility * Math.sqrt(dt) * (Math.random() * 2 - 1); // Simple Z approx
      
      currentVal = currentVal * Math.exp(drift + shock) + monthlyContribution;
      path.push(currentVal);
    }
    results.push(path);
  }

  const sortedPaths = results.sort((a, b) => a[months] - b[months]);
  
  const getPathAtPercentile = (p: number) => {
    const idx = Math.floor(sortedPaths.length * p);
    return sortedPaths[idx];
  };

  return {
    percentiles: {
      p10: getPathAtPercentile(0.1),
      p50: getPathAtPercentile(0.5),
      p90: getPathAtPercentile(0.9),
    },
    finalValues: sortedPaths.map(p => p[months])
  };
}
