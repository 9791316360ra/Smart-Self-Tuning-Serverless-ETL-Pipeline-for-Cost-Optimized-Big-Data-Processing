// Simulation Engine for Serverless ETL Routing

export const DATA_FORMATS = ['CSV', 'JSON', 'Parquet', 'XML'];
export const COMPLEXITY_LEVELS = ['Low', 'Medium', 'High'];

/**
 * Heuristic rules:
 * - Lambda Timeout is 15 minutes (900 seconds)
 * - Glue minimum billing is 1 minute, slower startup (simulated as base time)
 * 
 * Returns the estimated cost and time for both services, and selects the optimal one.
 */
export function simulateRoutingDecision(sizeMB, format, complexity) {
  // Complexity multipliers
  let compMulti = 1;
  if (complexity === 'Medium') compMulti = 2.5;
  if (complexity === 'High') compMulti = 8;
  
  if (format === 'XML') compMulti *= 1.5;
  if (format === 'Parquet') compMulti *= 0.8; // Faster to process columnar

  // --- MOCK LAMBDA ESTIMATIONS ---
  // Assuming 10240MB Lambda (large)
  // Let's say it can process 100MB per second for simple CSV.
  const baseProcessTimeLambdaSec = sizeMB / 100;
  const lambdaDurationSec = baseProcessTimeLambdaSec * compMulti;
  
  // Lambda cost: $0.0000166667 per GB-second
  // Used 10GB = $0.000166667 per second
  const lambdaCost = lambdaDurationSec * 0.000166667;
  const lambdaTimeout = lambdaDurationSec > 900; // 15 mins timeout
  
  // --- MOCK GLUE ESTIMATIONS ---
  // Glue has a startup time (~1 minute simulated here)
  const glueStartupDelaySecs = 60;
  // Let's say Spark is 5x faster for large data due to distributed nature
  const baseProcessTimeGlueSec = (sizeMB / 500) * compMulti; 
  const glueDurationSec = glueStartupDelaySecs + baseProcessTimeGlueSec;
  // Glue cost: roughly $0.44 per DPU-Hour. Say we use 2 DPUs = $0.88/hr => $0.000244 / sec
  const glueCost = (glueDurationSec < 60 ? 60 : glueDurationSec) * 0.000244;

  let chosenService = '';
  let reason = '';
  let finalCost = 0;
  let finalDuration = 0;
  let color = '';

  if (lambdaTimeout) {
    chosenService = 'AWS Glue';
    reason = 'Exceeds Lambda 15-minute timeout. Spark distributed processing required.';
    finalCost = glueCost;
    finalDuration = glueDurationSec;
    color = 'badge-purple';
  } else if (lambdaCost > glueCost && sizeMB > 5000) {
    chosenService = 'AWS Glue';
    reason = 'Data size is massive. Glue DPUs are more cost-efficient for this scale.';
    finalCost = glueCost;
    finalDuration = glueDurationSec;
    color = 'badge-purple';
  } else {
    chosenService = 'AWS Lambda';
    reason = 'Low latency requirement and cost-effective within 15m execution limit.';
    finalCost = lambdaCost;
    finalDuration = lambdaDurationSec;
    color = 'badge-orange';
  }

  return {
    chosenService,
    reason,
    lambda: { cost: lambdaCost, duration: lambdaDurationSec, willTimeout: lambdaTimeout },
    glue: { cost: glueCost, duration: glueDurationSec },
    finalCost,
    finalDuration,
    color,
    timestamp: new Date().toISOString(),
    id: Math.random().toString(36).substr(2, 9)
  };
}
