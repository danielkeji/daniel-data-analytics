import { useState } from "react";
import { motion } from "motion/react";
import {
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	LabelList,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import sqlProject3 from "../data/sqlProject3.json";

const chartTooltipStyle = {
	backgroundColor: "var(--color-process-ink)",
	border: "1px solid var(--color-graphite)",
	color: "var(--color-stainless)",
};

const chartTooltipTextStyle = {
	color: "var(--color-stainless)",
};

type HealthChartPoint = {
	healthBucket: string;
	avgVibration: number;
	readings: number;
};

type PressureChartPoint = {
	pressureBucket: string;
	avgFlow: number;
	avgYield: number;
	conversionRatio: number;
};

type FlowChartPoint = {
	flowBucket: string;
	avgYield: number;
	conversionRatio: number;
	readings: number;
};

type Correlation = {
	unit: string;
	correlation: number;
};

type TableRow = {
	variable: string;
	range: string;
	verdict: string;
};

type ProjectModule = {
	id: string;
	title: string;
	summary: string;
	query: string;
	chartData?: HealthChartPoint[] | PressureChartPoint[] | FlowChartPoint[];
	correlations?: Correlation[];
	tableData?: TableRow[];
};

function QueryBlock({ query }: { query: string }) {
	const [open, setOpen] = useState(false);
	const [copied, setCopied] = useState(false);

	const copyQuery = async () => {
		await navigator.clipboard.writeText(query);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1800);
	};

	return (
		<div className="border border-graphite/20 bg-process-ink">
			<div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
				<button
					type="button"
					aria-expanded={open}
					onClick={() => setOpen((isOpen) => !isOpen)}
					className="text-xs font-semibold text-stainless transition-colors hover:text-safety-amber focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
					{open ? "Collapse SQL Query" : "Show SQL Query"}
				</button>
				<button
					type="button"
					onClick={copyQuery}
					className="border-b border-stainless pb-1 text-xs font-semibold text-stainless transition-colors hover:border-safety-amber hover:text-safety-amber focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
					{copied ? "Copied" : "Copy Query"}
				</button>
			</div>
			{open && (
				<pre className="overflow-x-auto border-t border-graphite/20 p-4 text-xs leading-6 text-stainless">
					<code>{query}</code>
				</pre>
			)}
		</div>
	);
}

function HealthVibrationChart({ data }: { data: HealthChartPoint[] }) {
	return (
		<div className="min-w-0">
			<p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-distillate-blue">
				Average Vibration by Sensor Health Bucket
			</p>
			<div className="aspect-video min-h-64 w-full">
			<ResponsiveContainer width="100%" height="100%">
				<BarChart
					data={data}
					margin={{ top: 24, right: 16, left: 0, bottom: 44 }}>
					<CartesianGrid stroke="var(--color-graphite)" strokeDasharray="3 3" />
					<XAxis
						dataKey="healthBucket"
						angle={-24}
						textAnchor="end"
						height={56}
						stroke="var(--color-graphite)"
						tick={{ fill: "var(--color-process-ink)", fontSize: 12 }}
					/>
					<YAxis
						stroke="var(--color-graphite)"
						tick={{ fill: "var(--color-process-ink)", fontSize: 12 }}
					/>
					<Tooltip
						contentStyle={chartTooltipStyle}
						labelStyle={chartTooltipTextStyle}
						itemStyle={chartTooltipTextStyle}
					/>
					<Bar
						dataKey="avgVibration"
						fill="var(--color-distillate-blue)"
						radius={[3, 3, 0, 0]}
					>
						<LabelList
							dataKey="avgVibration"
							position="top"
							fill="var(--color-process-ink)"
							fontSize={12}
						/>
					</Bar>
				</BarChart>
			</ResponsiveContainer>
			</div>
		</div>
	);
}

function PressureOptimumChart({ data }: { data: PressureChartPoint[] }) {
	return (
		<div className="min-w-0">
			<p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-distillate-blue">
				Conversion Ratio by Reactor Pressure
			</p>
			<div className="aspect-video min-h-64 w-full">
			<ResponsiveContainer width="100%" height="100%">
				<BarChart
					data={data}
					margin={{ top: 24, right: 16, left: 0, bottom: 44 }}>
					<CartesianGrid stroke="var(--color-graphite)" strokeDasharray="3 3" />
					<XAxis
						dataKey="pressureBucket"
						angle={-24}
						textAnchor="end"
						height={56}
						stroke="var(--color-graphite)"
						tick={{ fill: "var(--color-process-ink)", fontSize: 12 }}
					/>
					<YAxis
						domain={[0.14, 0.15]}
						stroke="var(--color-graphite)"
						tick={{ fill: "var(--color-process-ink)", fontSize: 12 }}
					/>
					<Tooltip
						contentStyle={chartTooltipStyle}
						labelStyle={chartTooltipTextStyle}
						itemStyle={chartTooltipTextStyle}
					/>
					<Bar dataKey="conversionRatio" radius={[3, 3, 0, 0]}>
						{data.map((point) => (
							<Cell
								key={point.pressureBucket}
								fill={
									point.pressureBucket === "28-32 bar"
										? "var(--color-safety-amber)"
										: "var(--color-distillate-blue)"
								}
							/>
						))}
						<LabelList
							dataKey="conversionRatio"
							position="top"
							fill="var(--color-process-ink)"
							fontSize={12}
						/>
					</Bar>
				</BarChart>
			</ResponsiveContainer>
			</div>
		</div>
	);
}

function FlowChart({
	data,
	dataKey,
	title,
}: {
	data: FlowChartPoint[];
	dataKey: "avgYield" | "conversionRatio";
	title: string;
}) {
	return (
		<div className="min-w-0">
			<p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-distillate-blue">
				{title}
			</p>
			<div className="aspect-4/3 min-h-56 w-full">
				<ResponsiveContainer width="100%" height="100%">
					<BarChart
						data={data}
						margin={{ top: 12, right: 12, left: 0, bottom: 38 }}>
						<CartesianGrid
							stroke="var(--color-graphite)"
							strokeDasharray="3 3"
						/>
						<XAxis
							dataKey="flowBucket"
							angle={-24}
							textAnchor="end"
							height={56}
							stroke="var(--color-graphite)"
							tick={{ fill: "var(--color-process-ink)", fontSize: 12 }}
						/>
						<YAxis
							stroke="var(--color-graphite)"
							tick={{ fill: "var(--color-process-ink)", fontSize: 12 }}
						/>
						<Tooltip
							contentStyle={chartTooltipStyle}
							labelStyle={chartTooltipTextStyle}
							itemStyle={chartTooltipTextStyle}
						/>
						<Bar
							dataKey={dataKey}
							fill="var(--color-distillate-blue)"
							radius={[3, 3, 0, 0]}
						>
							<LabelList
								dataKey={dataKey}
								position="top"
								fill="var(--color-process-ink)"
								fontSize={12}
							/>
						</Bar>
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}

function ModuleVisual({ module }: { module: ProjectModule }) {
	if (
		module.id === "health_vibration" &&
		module.chartData &&
		module.correlations
	) {
		return (
			<div className="space-y-6">
				<HealthVibrationChart data={module.chartData as HealthChartPoint[]} />
				<div className="grid gap-3 sm:grid-cols-3">
					{module.correlations.map(({ unit, correlation }) => (
						<div
							key={unit}
							className="border border-graphite/20 bg-process-ink p-4 text-stainless">
							<p className="text-xs leading-5 text-stainless/70">{unit}</p>
							<p className="mt-2 text-sm font-semibold text-safety-amber">
								r = {correlation.toFixed(2)}
							</p>
						</div>
					))}
				</div>
			</div>
		);
	}

	if (module.id === "pressure_optimum" && module.chartData) {
		return (
			<div className="space-y-3">
				<PressureOptimumChart data={module.chartData as PressureChartPoint[]} />
				<p className="text-xs text-safety-amber">
					28-32 bar is the highlighted optimum.
				</p>
			</div>
		);
	}

	if (module.id === "flow_confound" && module.chartData) {
		const data = module.chartData as FlowChartPoint[];
		return (
			<div className="space-y-4">
				<div className="grid gap-8 lg:grid-cols-2">
					<FlowChart
						data={data}
						dataKey="avgYield"
						title="Looks like a big effect: average yield"
					/>
					<FlowChart
						data={data}
						dataKey="conversionRatio"
						title="Reality: conversion ratio stays flat"
					/>
				</div>
				<p className="text-xs leading-5 text-graphite">
					Caveat: the below-500 bucket has 2,038 readings, while the 700+ bucket
					has only 71.
				</p>
			</div>
		);
	}

	if (module.id === "no_effect_summary" && module.tableData) {
		return (
			<div className="overflow-x-auto">
				<table className="w-full min-w-xl border-collapse text-left text-sm">
					<thead>
						<tr className="border-b border-graphite/20 text-xs uppercase tracking-[0.08em] text-distillate-blue">
							<th className="px-3 py-3 font-semibold">Variable</th>
							<th className="px-3 py-3 font-semibold">Range</th>
							<th className="px-3 py-3 font-semibold">Verdict</th>
						</tr>
					</thead>
					<tbody>
						{module.tableData.map(({ variable, range, verdict }) => (
							<tr
								key={variable}
								className="border-b border-graphite/20 last:border-b-0">
								<td className="px-3 py-4 font-semibold text-stainless">
									{variable}
								</td>
								<td className="px-3 py-4 text-graphite">{range}</td>
								<td className="px-3 py-4 text-graphite">{verdict}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		);
	}

	return null;
}

function AnalysisModules() {
	return (
		<motion.div
			initial="hidden"
			animate="visible"
			variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
			className="space-y-5">
			{(sqlProject3.modules as ProjectModule[]).map((module) => (
				<motion.article
					key={module.id}
					variants={{
						hidden: { opacity: 0, y: 14 },
						visible: { opacity: 1, y: 0 },
					}}
					className="border border-graphite/20 bg-stainless p-5 sm:p-6">
					<h3 className="font-serif text-2xl leading-tight text-process-ink">
						{module.title}
					</h3>
					<p className="mt-3 max-w-[70ch] text-sm leading-7 text-graphite">
						{module.summary}
					</p>
					<div className="mt-6 bg-process-ink p-3 sm:p-5">
						<ModuleVisual module={module} />
					</div>
					<div className="mt-5">
						<QueryBlock query={module.query} />
					</div>
				</motion.article>
			))}
		</motion.div>
	);
}

export function SqlProject3() {
	return (
		<section
			id="sql-project-3"
			className="bg-stainless px-6 py-24 font-sans text-process-ink sm:px-10 sm:py-32 lg:px-20">
			<div className="mx-auto max-w-330">
				<div className="max-w-3xl">
					<p className="mb-5 text-xs font-semibold tracking-[0.08em] text-distillate-blue">
						SQL PROJECT 03
					</p>
					<h2 className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-6xl">
						{sqlProject3.projectTitle}
					</h2>
					<p className="mt-5 text-sm leading-7 text-graphite sm:text-base">
						{sqlProject3.overview.summary}
					</p>
				</div>

				<div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
					{sqlProject3.overview.metrics.map((metric) => (
						<div
							key={metric.label}
							className="border border-graphite/20 bg-stainless p-4">
							<p className="text-2xl font-semibold text-process-ink">
								{metric.value}
							</p>
							<p className="mt-2 text-xs text-graphite">{metric.label}</p>
						</div>
					))}
				</div>

				<p className="mt-8 text-xs text-distillate-blue">{sqlProject3.tag}</p>
				<div className="mt-8">
					<AnalysisModules />
				</div>
			</div>
		</section>
	);
}
