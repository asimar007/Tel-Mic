import { BarChartIcon, TrendingUpIcon } from "lucide-react";
import SampleBadge from "./SampleBadge";

interface Sale {
  name: string;
  value: number;
  percentage: number;
}

const sales: Sale[] = [
  { name: "本社", value: 2925484, percentage: 49 },
  { name: "常滑", value: 2925484, percentage: 49 },
  { name: "知立", value: 2925484, percentage: 49 },
  { name: "博多", value: 2925484, percentage: 49 },
  { name: "島根", value: 2925484, percentage: 49 },
  { name: "東京", value: 2925484, percentage: 49 },
  { name: "名古屋", value: 2925484, percentage: 49 },
  { name: "CRM", value: 272925484, percentage: 49 },
];

const total = sales.reduce((sum, sale) => sum + sale.value, 0);
const totalPercentage = 49;

export default function SalesDashboard() {
  return (
    <div className="w-full h-full">
      <div className="flex flex-col py-6 w-full h-full bg-black text-white border border-blue-900 shadow-2xl overflow-hidden rounded-sm">
        <div className="h-full flex flex-col p-1 space-y-2">
          {/* Header with icon and title */}
          <div className="flex items-center gap-2">
            <div className="text-cyan-400 bg-[#0d2a47] p-2 rounded-lg shadow-lg">
              <BarChartIcon className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-cyan-300" />
            </div>
            <div>
              <h2 className="text-lg md:text-xl lg:text-2xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 tracking-wide">
                当月売上合計
              </h2>
            </div>
            <SampleBadge />
          </div>

          {/* Main metrics */}
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div className="flex items-baseline gap-1">
              <span className="text-cyan-100 text-xl md:text-2xl lg:text-3xl">
                ¥
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                {total.toLocaleString("en-US")}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1">
                <TrendingUpIcon className="w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-emerald-400" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-400 text-3xl md:text-4xl lg:text-5xl font-bold">
                  {totalPercentage}%
                </span>
              </div>
              <span className="text-cyan-100 text-base md:text-lg lg:text-xl">
                達成率
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-4 md:h-6 lg:h-8 bg-[#0d2a47] rounded-lg overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.5)] animate-in slide-in-from-left animation-duration-1500 delay-400 ease-[cubic-bezier(0,0,0.58,1)] fill-mode-backwards"
              style={{ width: `${totalPercentage}%` }}
            />
          </div>

          {/* Regional/Department breakdown */}
          <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 lg:gap-4 mt-2">
            {[sales.slice(0, 4), sales.slice(4)].map((column) => (
              <div
                key={column[0].name}
                className="flex flex-col space-y-3 md:space-y-4 lg:space-y-5 h-full"
              >
                {column.map((sale) => (
                  <RegionalMetric key={sale.name} {...sale} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RegionalMetric({ name, value, percentage }: Sale) {
  return (
    <div className="flex justify-between items-center p-2 md:p-3 lg:p-4 bg-gradient-to-r from-[#0d2a47] to-[#0f3156] rounded-lg hover:bg-[#0f3156] transition-all duration-300 h-full flex-1 last:mb-2">
      <div className="flex items-center gap-2 md:gap-3 lg:gap-4">
        <div className="w-1 h-6 md:h-8 lg:h-10 bg-gradient-to-b from-emerald-400 to-cyan-500 rounded-full"></div>
        <div className="flex flex-col">
          <span className="text-cyan-50 font-medium text-fluid-base">
            {name}
          </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-400 font-bold text-fluid-sm">
            ¥{value.toLocaleString("en-US")}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-400 font-bold text-fluid-lg">
          {percentage} %
        </span>
        <span className="text-cyan-100 text-fluid-sm mt-0.5">達成率</span>
      </div>
    </div>
  );
}
