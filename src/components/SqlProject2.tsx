import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import sqlProject2 from "../data/sqlProject2.json";
import {
	Bar,
	BarChart,
	CartesianGrid,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";

const chartTooltipStyle = {
	backgroundColor: "var(--color-process-ink)",
	border: "1px solid var(--color-graphite)",
	color: "var(--color-stainless)",
};

const chartTooltipTextStyle = {
	color: "var(--color-stainless)",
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

function CleaningPipeline() {
	return (
		<motion.div
			initial="hidden"
			animate="visible"
			variants={{
				visible: { transition: { staggerChildren: 0.08 } },
			}}
			className="space-y-4">
			{sqlProject2.cleaningModules.map((module) => (
				<motion.article
					key={module.id}
					variants={{
						hidden: { opacity: 0, y: 14 },
						visible: { opacity: 1, y: 0 },
					}}
					className="border border-graphite/20 bg-stainless p-5 sm:p-6">
					<div className="flex flex-wrap items-start justify-between gap-4">
						<div>
							<p className="text-xs font-semibold uppercase tracking-[0.08em] text-distillate-blue">
								{module.step}
							</p>
							<h3 className="mt-2 font-serif text-2xl leading-tight text-process-ink">
								{module.title}
							</h3>
						</div>
					</div>
					<div className="mt-5 grid gap-3 sm:grid-cols-2">
						<div className="border border-graphite/20 px-3 py-3">
							<p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-safety-amber">
								Problem
							</p>
							<p className="mt-2 text-sm leading-6 text-graphite">
								{module.problem}
							</p>
						</div>
						<div className="border border-graphite/20 px-3 py-3">
							<p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-distillate-blue">
								Technique
							</p>
							<p className="mt-2 text-sm leading-6 text-graphite">
								{module.technique}
							</p>
						</div>
					</div>
					<div className="mt-5">
						<QueryBlock query={module.query} />
					</div>
				</motion.article>
			))}
		</motion.div>
	);
}

function EdaChart({ moduleId }: { moduleId: string }) {
	const module = sqlProject2.edaModules.find(({ id }) => id === moduleId);
	if (!module) return null;

	if (moduleId === "full_shutdowns") {
		const shutdowns = module.data as Array<{
			company: string;
			industry: string;
			totalLaidOff: number;
			date: string;
		}>;

		return (
			<div className="space-y-3">
				{shutdowns.map(({ company, industry, totalLaidOff, date }, index) => (
					<div
						key={company}
						className="flex flex-wrap items-center gap-4 border border-graphite/20 bg-process-ink px-4 py-4 text-stainless">
						<span className="text-xs text-stainless/60">
							{String(index + 1).padStart(2, "0")}
						</span>
						<div className="min-w-44 flex-1">
							<p className="text-sm font-semibold">{company}</p>
							<span className="mt-1 inline-block border border-stainless/30 px-2 py-1 text-[10px] text-stainless/70">
								{industry}
							</span>
						</div>
						<div className="text-right">
							<p className="text-sm font-semibold text-safety-amber">
								{totalLaidOff.toLocaleString()}
							</p>
							<p className="mt-1 text-xs text-graphite">{date}</p>
						</div>
					</div>
				))}
			</div>
		);
	}

	if (moduleId === "monthly_rolling") {
		const monthlyData = module.data as Array<{
			month: string;
			monthlyLayoffs: number;
			rollingTotal: number;
		}>;

		return (
			<div className="aspect-video min-h-64 w-full">
				<ResponsiveContainer width="100%" height="100%">
					<LineChart
						data={monthlyData}
						margin={{ top: 12, right: 16, left: 0, bottom: 64 }}>
						<CartesianGrid
							stroke="var(--color-graphite)"
							strokeDasharray="3 3"
						/>
						<XAxis
							dataKey="month"
							angle={-45}
							textAnchor="end"
							height={64}
							interval="preserveStartEnd"
							stroke="var(--color-stainless)"
						/>
						<YAxis stroke="var(--color-stainless)" />
						<Tooltip
							contentStyle={chartTooltipStyle}
							labelStyle={chartTooltipTextStyle}
							itemStyle={chartTooltipTextStyle}
						/>
						<Line
							type="monotone"
							dataKey="rollingTotal"
							stroke="var(--color-safety-amber)"
							strokeWidth={3}
							dot={{ fill: "var(--color-distillate-blue)", r: 3 }}
						/>
					</LineChart>
				</ResponsiveContainer>
			</div>
		);
	}

	if (moduleId === "top_per_year") {
		const yearlyData = module.data as Array<{
			company: string;
			year: number;
			layoffs: number;
			rank: number;
		}>;
		const yearlyGroups = [2020, 2021, 2022, 2023].map((year) => ({
			year,
			companies: yearlyData.filter((item) => item.year === year),
		}));

		return (
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{yearlyGroups.map(({ year, companies }) => (
					<div
						key={year}
						className="border border-graphite/20 bg-process-ink p-4 text-stainless">
						<h4 className="font-serif text-2xl text-stainless">{year}</h4>
						<div className="mt-4 space-y-2">
							{companies.map(({ company, layoffs, rank }) => (
								<div
									key={`${year}-${company}`}
									className="flex items-start gap-2 border-t border-graphite/20 pt-2">
									<span className="min-w-6 border border-stainless/30 px-1 py-0.5 text-center text-[10px] text-stainless/70">
										#{rank}
									</span>
									<div className="min-w-0 flex-1">
										<p className="truncate text-xs text-stainless">{company}</p>
										<p className="mt-1 text-xs text-safety-amber">
											{layoffs.toLocaleString()}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		);
	}

	const dataKey =
		moduleId === "top_companies"
			? "company"
			: moduleId === "country_totals"
				? "country"
				: "industry";
	const chartData = module.data as Array<{
		company?: string;
		industry?: string;
		country?: string;
		layoffs: number;
	}>;
	return (
		<div className="aspect-video w-full min-h-64">
			<ResponsiveContainer width="100%" height="100%">
				<BarChart
					data={chartData}
					margin={{ top: 12, right: 16, left: 0, bottom: 28 }}>
					<CartesianGrid stroke="var(--color-graphite)" strokeDasharray="3 3" />
					<XAxis
						dataKey={dataKey}
						angle={-24}
						textAnchor="end"
						height={56}
						stroke="var(--color-stainless)"
					/>
					<YAxis stroke="var(--color-stainless)" />
					<Tooltip
						contentStyle={chartTooltipStyle}
						labelStyle={chartTooltipTextStyle}
						itemStyle={chartTooltipTextStyle}
					/>
					<Bar dataKey="layoffs" fill="#3C8FA3" radius={[3, 3, 0, 0]} />
				</BarChart>
			</ResponsiveContainer>
		</div>
	);
}

function ExploratoryAnalysis() {
	return (
		<motion.div
			initial="hidden"
			animate="visible"
			variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
			className="space-y-5">
			{sqlProject2.edaModules.map((module) => (
				<motion.article
					key={module.id}
					variants={{
						hidden: { opacity: 0, y: 14 },
						visible: { opacity: 1, y: 0 },
					}}
					className="border border-graphite/20 bg-stainless p-5 sm:p-6">
					<h3 className="font-serif text-2xl text-process-ink">
						{module.title}
					</h3>
					<p className="mt-3 max-w-[66ch] text-sm leading-7 text-graphite">
						{module.summary}
					</p>
					<div className="mt-6 bg-process-ink p-3 sm:p-5">
						<EdaChart moduleId={module.id} />
					</div>
					<div className="mt-5">
						<QueryBlock query={module.query} />
					</div>
				</motion.article>
			))}
		</motion.div>
	);
}

export function SqlProject2() {
	const [activeTab, setActiveTab] = useState<"cleaning" | "eda">("cleaning");

	return (
		<section
			id="sql-project-2"
			className="bg-stainless px-6 py-24 font-sans text-process-ink sm:px-10 sm:py-32 lg:px-20">
			<div className="mx-auto max-w-330">
				<div className="max-w-3xl">
					<p className="mb-5 text-xs font-semibold tracking-[0.08em] text-distillate-blue">
						SQL PROJECT 02
					</p>
					<h2 className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-6xl">
						{sqlProject2.projectTitle}
					</h2>
					<p className="mt-5 text-sm leading-7 text-graphite sm:text-base">
						{sqlProject2.overview.summary}
					</p>
				</div>

				<div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
					{sqlProject2.overview.metrics.map((metric) => (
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

				<p className="mt-8 text-xs text-distillate-blue">{sqlProject2.tag}</p>
				<div
					role="tablist"
					aria-label="SQL project views"
					className="mt-8 flex max-w-full gap-2 overflow-x-auto border-b border-graphite/20">
					{[
						{ id: "cleaning" as const, label: "Data Cleaning Pipeline" },
						{ id: "eda" as const, label: "Exploratory Data Analysis" },
					].map((tab) => (
						<button
							key={tab.id}
							type="button"
							role="tab"
							aria-selected={activeTab === tab.id}
							onClick={() => setActiveTab(tab.id)}
							className={`shrink-0 border-b-2 px-3 pb-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4 ${activeTab === tab.id ? "border-distillate-blue font-semibold text-process-ink" : "border-transparent text-graphite hover:text-distillate-blue"}`}>
							{tab.label}
						</button>
					))}
				</div>

				<div className="mt-8">
					<AnimatePresence mode="wait">
						<motion.div
							key={activeTab}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							transition={{ duration: 0.25 }}>
							{activeTab === "cleaning" ? (
								<CleaningPipeline />
							) : (
								<ExploratoryAnalysis />
							)}
						</motion.div>
					</AnimatePresence>
				</div>
			</div>
		</section>
	);
}
