import React, { useState, useMemo, useCallback } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Line,
  ComposedChart,
  Cell
} from 'recharts';
import { BlockMath } from 'react-katex';
import {
  RefreshCw,
  Plus,
  Trash2,
  Info,
  TrendingUp,
  Move
} from 'lucide-react';

/**
 * Calculate OLS regression coefficients
 */
function calculateOLS(data) {
  const n = data.length;
  if (n < 2) return { beta0: 0, beta1: 0, r2: 0, residuals: [] };

  const sumX = data.reduce((s, p) => s + p.x, 0);
  const sumY = data.reduce((s, p) => s + p.y, 0);
  const sumXY = data.reduce((s, p) => s + p.x * p.y, 0);
  const sumX2 = data.reduce((s, p) => s + p.x * p.x, 0);
  const sumY2 = data.reduce((s, p) => s + p.y * p.y, 0);

  const xMean = sumX / n;
  const yMean = sumY / n;

  const Sxx = sumX2 - n * xMean * xMean;
  const Sxy = sumXY - n * xMean * yMean;
  const Syy = sumY2 - n * yMean * yMean;

  const beta1 = Sxx !== 0 ? Sxy / Sxx : 0;
  const beta0 = yMean - beta1 * xMean;

  // Calculate fitted values and residuals
  const residuals = data.map(p => {
    const yHat = beta0 + beta1 * p.x;
    return {
      ...p,
      yHat,
      residual: p.y - yHat
    };
  });

  // Calculate R-squared
  const SSE = residuals.reduce((s, p) => s + p.residual * p.residual, 0);
  const SST = Syy;
  const r2 = SST !== 0 ? 1 - SSE / SST : 0;

  // Calculate standard error of beta1
  const MSE = n > 2 ? SSE / (n - 2) : 0;
  const seBeta1 = Sxx !== 0 ? Math.sqrt(MSE / Sxx) : 0;

  // Calculate leverage for each point
  const leverages = data.map(p => {
    const h = 1 / n + (p.x - xMean) ** 2 / Sxx;
    return { ...p, leverage: h };
  });

  return {
    beta0,
    beta1,
    r2,
    residuals,
    MSE,
    seBeta1,
    leverages,
    xMean,
    yMean,
    n
  };
}

/**
 * Generate initial random data
 */
function generateData(n = 10, noise = 2) {
  const data = [];
  for (let i = 0; i < n; i++) {
    const x = Math.random() * 10;
    const y = 2 + 1.5 * x + (Math.random() - 0.5) * noise * 2;
    data.push({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, id: i });
  }
  return data;
}

/**
 * Custom tooltip for scatter plot
 */
function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;

  const data = payload[0].payload;
  return (
    <div className="bg-surface border border-surface-light rounded-lg p-3 shadow-lg">
      <p className="text-sm text-gray-300">
        <span className="text-primary">x:</span> {data.x.toFixed(2)}
      </p>
      <p className="text-sm text-gray-300">
        <span className="text-primary">y:</span> {data.y.toFixed(2)}
      </p>
      {data.yHat !== undefined && (
        <p className="text-sm text-gray-300">
          <span className="text-secondary">ŷ:</span> {data.yHat.toFixed(2)}
        </p>
      )}
      {data.residual !== undefined && (
        <p className="text-sm text-gray-300">
          <span className="text-amber-400">residual:</span> {data.residual.toFixed(2)}
        </p>
      )}
      {data.leverage !== undefined && (
        <p className="text-sm text-gray-300">
          <span className="text-red-400">leverage:</span> {data.leverage.toFixed(3)}
        </p>
      )}
    </div>
  );
}

/**
 * InteractiveVisualizer - Regression visualization with draggable points
 */
export function InteractiveVisualizer() {
  const [data, setData] = useState(() => generateData(8, 3));
  const [showResiduals, setShowResiduals] = useState(true);
  const [showLeverage, setShowLeverage] = useState(false);
  const [draggedPoint, setDraggedPoint] = useState(null);

  // Calculate regression
  const regression = useMemo(() => calculateOLS(data), [data]);

  // Generate line data for the regression line
  const lineData = useMemo(() => {
    if (data.length < 2) return [];
    const xMin = Math.min(...data.map(d => d.x)) - 1;
    const xMax = Math.max(...data.map(d => d.x)) + 1;
    return [
      { x: xMin, y: regression.beta0 + regression.beta1 * xMin },
      { x: xMax, y: regression.beta0 + regression.beta1 * xMax }
    ];
  }, [data, regression]);

  // Handle adding a new point
  const handleAddPoint = useCallback(() => {
    const newX = Math.random() * 10;
    const newY = Math.random() * 15;
    setData(prev => [...prev, {
      x: Math.round(newX * 10) / 10,
      y: Math.round(newY * 10) / 10,
      id: Date.now()
    }]);
  }, []);

  // Handle removing a point
  const handleRemovePoint = useCallback((id) => {
    setData(prev => prev.filter(p => p.id !== id));
  }, []);

  // Handle point drag
  const handleDrag = useCallback((pointId, newX, newY) => {
    setData(prev => prev.map(p =>
      p.id === pointId
        ? { ...p, x: Math.round(newX * 10) / 10, y: Math.round(newY * 10) / 10 }
        : p
    ));
  }, []);

  // Reset to new random data
  const handleReset = useCallback(() => {
    setData(generateData(8, 3));
  }, []);

  // Add outlier
  const handleAddOutlier = useCallback(() => {
    const xPos = Math.random() > 0.5 ? 9 : 1;
    const yOutlier = regression.beta0 + regression.beta1 * xPos + (Math.random() > 0.5 ? 8 : -8);
    setData(prev => [...prev, {
      x: xPos,
      y: Math.round(yOutlier * 10) / 10,
      id: Date.now(),
      isOutlier: true
    }]);
  }, [regression]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-surface rounded-xl p-6 border border-surface-light">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/20 rounded-lg">
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white mb-1">
              Interactive Regression Visualizer
            </h2>
            <p className="text-gray-400 text-sm">
              Drag points to see how the regression line and coefficients change.
              Observe the effects of leverage and influence.
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3">
        <button onClick={handleReset} className="btn-ghost flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Reset Data
        </button>
        <button onClick={handleAddPoint} className="btn-ghost flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Point
        </button>
        <button onClick={handleAddOutlier} className="btn-secondary flex items-center gap-2">
          <Move className="w-4 h-4" />
          Add Outlier
        </button>
        <div className="flex-1" />
        <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
          <input
            type="checkbox"
            checked={showResiduals}
            onChange={(e) => setShowResiduals(e.target.checked)}
            className="rounded text-primary"
          />
          Show Residuals
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
          <input
            type="checkbox"
            checked={showLeverage}
            onChange={(e) => setShowLeverage(e.target.checked)}
            className="rounded text-primary"
          />
          Color by Leverage
        </label>
      </div>

      {/* Chart */}
      <div className="bg-surface rounded-xl p-4 border border-surface-light">
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis
              dataKey="x"
              type="number"
              domain={['dataMin - 1', 'dataMax + 1']}
              stroke="#64748b"
              tickFormatter={(v) => v.toFixed(1)}
            />
            <YAxis
              dataKey="y"
              type="number"
              domain={['dataMin - 2', 'dataMax + 2']}
              stroke="#64748b"
              tickFormatter={(v) => v.toFixed(1)}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* Residual lines */}
            {showResiduals && regression.residuals.map((point, idx) => (
              <ReferenceLine
                key={`residual-${idx}`}
                segment={[
                  { x: point.x, y: point.y },
                  { x: point.x, y: point.yHat }
                ]}
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="4 2"
              />
            ))}

            {/* Regression line */}
            <Line
              data={lineData}
              dataKey="y"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={false}
              isAnimationActive={false}
            />

            {/* Data points */}
            <Scatter
              data={regression.leverages}
              fill="#8b5cf6"
              isAnimationActive={false}
            >
              {regression.leverages.map((entry, index) => {
                // Color based on leverage if enabled
                let fill = '#8b5cf6';
                if (showLeverage) {
                  const leverageRatio = entry.leverage / (2 / regression.n);
                  if (leverageRatio > 2) fill = '#ef4444';
                  else if (leverageRatio > 1) fill = '#f59e0b';
                  else fill = '#22c55e';
                }
                if (entry.isOutlier) fill = '#ef4444';

                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={fill}
                    style={{ cursor: 'move' }}
                  />
                );
              })}
            </Scatter>
          </ComposedChart>
        </ResponsiveContainer>

        {/* Point list for deletion */}
        <div className="mt-4 flex flex-wrap gap-2">
          {data.map((point, idx) => (
            <button
              key={point.id}
              onClick={() => handleRemovePoint(point.id)}
              className="px-2 py-1 bg-surface-light rounded text-xs text-gray-400 hover:bg-red-900/30 hover:text-red-400 transition-colors flex items-center gap-1"
              title="Click to remove"
            >
              ({point.x.toFixed(1)}, {point.y.toFixed(1)})
              <Trash2 className="w-3 h-3" />
            </button>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Coefficients */}
        <div className="bg-surface rounded-xl p-6 border border-surface-light">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            Regression Coefficients
          </h3>

          <div className="space-y-4">
            <div className="bg-surface-light rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-2">Fitted Model:</div>
              <BlockMath math={`\\hat{y} = ${regression.beta0.toFixed(3)} + ${regression.beta1.toFixed(3)}x`} />
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-surface-light rounded-lg p-3">
                <div className="text-2xl font-bold text-primary">
                  {regression.beta0.toFixed(3)}
                </div>
                <div className="text-xs text-gray-400">Intercept (β₀)</div>
              </div>
              <div className="bg-surface-light rounded-lg p-3">
                <div className="text-2xl font-bold text-secondary">
                  {regression.beta1.toFixed(3)}
                </div>
                <div className="text-xs text-gray-400">Slope (β₁)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Fit Statistics */}
        <div className="bg-surface rounded-xl p-6 border border-surface-light">
          <h3 className="text-lg font-semibold text-white mb-4">
            Model Fit Statistics
          </h3>

          <div className="space-y-4">
            <div className="bg-surface-light rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">R² (Coefficient of Determination)</span>
                <span className="text-lg font-bold text-green-400">
                  {(regression.r2 * 100).toFixed(1)}%
                </span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-500 via-amber-500 to-green-500"
                  style={{ width: `${Math.max(0, Math.min(100, regression.r2 * 100))}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-surface-light rounded-lg p-3">
                <div className="text-xl font-bold text-amber-400">
                  {regression.n}
                </div>
                <div className="text-xs text-gray-400">Sample Size (n)</div>
              </div>
              <div className="bg-surface-light rounded-lg p-3">
                <div className="text-xl font-bold text-red-400">
                  {Math.sqrt(regression.MSE).toFixed(3)}
                </div>
                <div className="text-xs text-gray-400">Residual Std Error</div>
              </div>
            </div>

            <div className="bg-surface-light rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-gray-300">
                SE(β₁) = {regression.seBeta1.toFixed(4)}
              </div>
              <div className="text-xs text-gray-400">Standard Error of Slope</div>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-6 border border-primary/30">
        <h4 className="text-lg font-semibold text-white mb-3">Key Insights</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span><strong>Leverage:</strong> Points with extreme x-values have more influence on the slope. These are shown in red/amber when "Color by Leverage" is enabled.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span><strong>Residuals:</strong> The vertical lines show the difference between observed and fitted values. OLS minimizes the sum of squared residuals.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span><strong>R²:</strong> Proportion of variance explained. Watch how adding an outlier can dramatically change this value.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default InteractiveVisualizer;
