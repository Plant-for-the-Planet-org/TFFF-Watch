"use client";

import { toReadable } from "@/lib/format";
import { useForestCoverChangeData } from "@/stores/forest-cover.store";
import { payoutUsd } from "@/domain/eligibility";
import { DATASET_MIN_YEAR } from "@/domain/dataset";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const chartColor = {
  stroke: "#007A49",
  fill: "#007A49",
};

type ChartData = {
  year: string;
  value: number;
};

type TooltipProps = {
  active?: boolean;
  label?: string | number;
  payload?: { value?: number }[];
};

// Hover tooltip, same look as the Forest Cover Change chart: year, colour
// swatch, series name and the payout.
function ChartTooltip({ active, label, payload }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-base-gray/50 bg-white p-3 text-sm shadow-custom">
      <p className="font-semibold mb-1">{label}</p>
      <p className="flex items-center gap-2">
        <span
          aria-hidden
          className="inline-block w-3 h-3 rounded-sm"
          style={{ backgroundColor: chartColor.stroke }}
        />
        <span>Payout</span>
        <span className="ml-auto pl-4 font-semibold">
          ${toReadable(Number(payload[0].value))}
        </span>
      </p>
    </div>
  );
}

export default function AnnualPayoutAreaChart() {
  const { forestCoverChangeDataByCountry } = useForestCoverChangeData();

  const [chartData, setChartData] = useState<ChartData[]>([]);

  // Charts start at DATASET_MIN_YEAR (2022).
  const minYear = DATASET_MIN_YEAR - 1;

  useEffect(() => {
    if (!forestCoverChangeDataByCountry?.length) return;

    const _chartData = forestCoverChangeDataByCountry
      .filter((el) => +el.year > minYear)
      .map((el) => ({
        year: el.year,
        value:
          payoutUsd(el),
      }));

    setChartData(_chartData);
  }, [forestCoverChangeDataByCountry, minYear]);

  return (
    <div>
      <ResponsiveContainer width="100%" height="100%" minHeight={400}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={chartColor.stroke}
                stopOpacity={0.1}
              />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <YAxis
            type="number"
            fontSize={14}
            tickLine={false}
            tickFormatter={(value) => `$${toReadable(value)}`}
          />
          <XAxis dataKey="year" fontSize={14} tickLine={false} />
          <Tooltip content={<ChartTooltip />} />
          <Area
            dataKey="value"
            strokeWidth={2}
            stroke={chartColor.stroke}
            dot={{ stroke: chartColor.stroke, fill: chartColor.fill, r: 4 }}
            activeDot={{ r: 5 }}
            fill="url(#lineGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
