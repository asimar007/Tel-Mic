import React, { useState, useEffect } from "react";

const DateTime: React.FC = () => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    const japanTime = date.toLocaleString("ja-JP", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    return japanTime.replace(/\//g, "-");
  };

  return (
    <div className="border border-blue-900 rounded-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] group animate-in fade-in zoom-in-90 animation-duration-500">
      <div className="flex flex-col items-center space-y-1">
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 tracking-wider group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-blue-300 transition-all duration-300">
          {formatDate(currentDateTime)}
        </div>
      </div>
    </div>
  );
};

export default DateTime;
