import { TrendingUp, TrendingDown, ArrowRight } from "lucide-react";
import { useState } from "react";
import SampleBadge from "./SampleBadge";

interface NikkeiTickerProps {
  currentValue: number;
  change: number;
}

const StockPrice: React.FC = () => {
  const [stockData] = useState({
    currentValue: 31828.26,
    change: 4081.44,
  });

  return (
    <NikkeiTicker
      currentValue={stockData.currentValue}
      change={stockData.change}
    />
  );
};

function NikkeiTicker({ currentValue, change }: NikkeiTickerProps) {
  const formattedCurrentValue = currentValue.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const formattedChange = change.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: "never",
  });

  const percentChange = ((change / (currentValue - change)) * 100).toFixed(2);

  const isNegative = change < 0;
  const isPositive = change > 0;

  // Replace the text direction icon with Lucide components
  const DirectionIcon = isPositive
    ? TrendingUp
    : isNegative
    ? TrendingDown
    : ArrowRight;

  return (
    <div
      className="w-full bg-gradient-to-br from-gray-900 to-black rounded-sm overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-blue-900 animate-in fade-in slide-in-from-bottom-[20px] animation-duration-500"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-black flex justify-between items-center border-b border-blue-500/30">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
          <span className="text-sm sm:text-base md:text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            日経平均株価
          </span>
          <SampleBadge />
        </div>
        <span className="text-sm sm:text-base md:text-lg text-blue-200">
          Nikkei 225
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col divide-y divide-blue-900/50">
        {/* Current Value */}
        <div
          className="bg-gradient-to-r from-blue-600 to-blue-500 text-white flex justify-between items-center p-1 sm:p-4 animate-in fade-in slide-in-from-left-[20px] animation-duration-400 delay-200 fill-mode-backwards"
        >
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-bold text-white">
              現在値
            </span>
            <span className="text-xs sm:text-sm text-white">Current</span>
          </div>
          <span
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white animate-in zoom-in-90 animation-duration-500 delay-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] fill-mode-backwards"
          >
            {formattedCurrentValue}
          </span>
        </div>

        {/* Change */}
        <div
          className={`flex justify-between items-center p-1 sm:p-4 animate-in fade-in slide-in-from-right-[20px] animation-duration-400 delay-400 fill-mode-backwards ${
            isPositive
              ? "bg-gradient-to-r from-green-600 to-green-500"
              : isNegative
              ? "bg-gradient-to-r from-red-600 to-red-500"
              : "bg-gradient-to-r from-gray-600 to-gray-500"
          }`}
        >
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-bold text-white">
              前日比
            </span>
            <span className="text-xs sm:text-sm text-white/80">Change</span>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center">
              <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mr-1">
                {isNegative && "-"}
                {formattedChange}
              </span>
              <DirectionIcon className="size-5 sm:size-6 md:size-7.5 lg:size-9" />
            </div>
            <span className="text-sm text-white/80">
              {isNegative && ""}
              {percentChange}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StockPrice;
