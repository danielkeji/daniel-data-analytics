import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
	BarChart,
	Bar,
	ScatterChart,
	Scatter,
	XAxis,
	YAxis,
	Tooltip,
	ResponsiveContainer,
	Cell,
	CartesianGrid,
} from "recharts";

function SkillPoint({ cx, cy, fill, payload }: any) {
	return (
		<g>
			<circle
				cx={cx}
				cy={cy}
				r={6}
				fill={fill}
				stroke="#f8fafc"
				strokeWidth={1.5}
			/>
			<text x={cx + 9} y={cy - 8} fill="#f8fafc" fontSize={11}>
				{payload.skill}
			</text>
		</g>
	);
}

interface SQLVisualInsightProps {
	activeTab: string;
	moduleData: any;
}

export const SQLVisualInsight: React.FC<SQLVisualInsightProps> = ({
	activeTab,
	moduleData,
}) => {
	return (
		<div className="w-full bg-process-ink/50 p-6 rounded-xl border border-graphite/20">
			<AnimatePresence mode="wait">
				{/* QUERY 1: DEMAND (Horizontal Bar Chart) */}
				{activeTab === "demand" && (
					<motion.div
						key="demand"
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -12 }}
						transition={{ duration: 0.25 }}
						className="h-80 w-full">
						<ResponsiveContainer width="100%" height="100%">
							<BarChart
								data={moduleData.data}
								layout="vertical"
								margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
								<XAxis type="number" stroke="#94a3b8" />
								<YAxis
									dataKey="skill"
									type="category"
									stroke="#94a3b8"
									width={90}
								/>
								<Tooltip
									cursor={{ fill: "rgba(255, 255, 255, 0.05)" }}
									contentStyle={{
										backgroundColor: "var(--color-process-ink)",
										borderColor: "var(--color-graphite)",
										borderRadius: "8px",
										color: "var(--color-stainless)",
									}}
									labelStyle={{ color: "var(--color-stainless)" }}
									itemStyle={{ color: "var(--color-stainless)" }}
								/>
								<Bar
									dataKey="count"
									radius={[0, 6, 6, 0]}
									animationDuration={1000}>
									{moduleData.data.map((_: any, index: number) => (
										<Cell
											key={`cell-${index}`}
											fill={index === 0 ? "#38bdf8" : "#0284c7"}
										/>
									))}
								</Bar>
							</BarChart>
						</ResponsiveContainer>
					</motion.div>
				)}

				{/* QUERY 2: ROLES (Staggered Cards with Skill Pills) */}
				{activeTab === "roles" && (
					<motion.div
						key="roles"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="space-y-3">
						{moduleData.data.map((item: any, idx: number) => (
							<motion.div
								key={idx}
								initial={{ opacity: 0, x: -15 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.2, delay: idx * 0.06 }}
								whileHover={{ scale: 1.01, x: 4 }}
								className="p-4 rounded-lg bg-slate-900/80 border border-slate-800 flex justify-between items-center hover:border-amber-500/40">
								<div>
									<h4 className="text-lg font-semibold text-slate-100">
										{item.company}
									</h4>
									<p className="text-sm text-slate-400">{item.role}</p>
									<div className="flex gap-1.5 mt-2 flex-wrap">
										{item.skills?.map((s: string, i: number) => (
											<span
												key={i}
												className="px-2 py-0.5 text-xs rounded bg-slate-800 text-slate-300 border border-slate-700">
												{s}
											</span>
										))}
									</div>
								</div>
								<span className="text-xl font-bold text-amber-400">
									{item.salary}
								</span>
							</motion.div>
						))}
					</motion.div>
				)}

				{/* QUERY 3: EMPLOYERS (Leaderboard List) */}
				{activeTab === "companies" && (
					<motion.div
						key="companies"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="space-y-2.5">
						{moduleData.data.map((item: any, idx: number) => (
							<motion.div
								key={idx}
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.2, delay: idx * 0.05 }}
								className="p-3.5 rounded-lg bg-slate-900/70 border border-slate-800 flex justify-between items-center">
								<div className="flex items-center gap-3">
									<span className="text-xs font-mono px-2 py-1 bg-slate-800 text-slate-400 rounded">
										0{idx + 1}
									</span>
									<div>
										<h5 className="text-sm font-medium text-slate-200">
											{item.company}
										</h5>
										<p className="text-xs text-slate-500">{item.role}</p>
									</div>
								</div>
								<span className="text-sm font-semibold text-amber-400">
									{item.salary}
								</span>
							</motion.div>
						))}
					</motion.div>
				)}

				{/* QUERY 4: OPTIMAL SKILLS (Scatter Plot: Demand vs. Salary) */}
				{activeTab === "optimal" && (
					<motion.div
						key="optimal"
						initial={{ opacity: 0, scale: 0.98 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.98 }}
						transition={{ duration: 0.25 }}
						className="h-80 w-full">
						<ResponsiveContainer width="100%" height="100%">
							<ScatterChart
								margin={{ top: 20, right: 20, bottom: 30, left: 20 }}>
								<CartesianGrid strokeDasharray="3 3" stroke="#334155" />
								<XAxis
									type="number"
									dataKey="demand"
									name="Demand"
									stroke="#94a3b8"
									unit=" jobs"
									domain={[80, 420]}
								/>
								<YAxis
									type="number"
									dataKey="rawSalary"
									name="Salary"
									stroke="#94a3b8"
									unit="$"
									domain={[85000, 105000]}
								/>
								<Tooltip
									cursor={{ strokeDasharray: "3 3" }}
									content={({ payload }) => {
										if (payload && payload.length) {
											const data = payload[0].payload;
											return (
												<div className="border border-graphite bg-process-ink p-2.5 text-xs text-stainless shadow-lg">
													<p className="font-bold text-stainless">
														{data.skill}
													</p>
													<p className="text-stainless">
														Demand: {data.demand} postings
													</p>
													<p className="text-stainless">
														Avg Salary: {data.avgSalary}
													</p>
												</div>
											);
										}
										return null;
									}}
								/>
								<Scatter
									name="Skills"
									data={moduleData.data}
									shape={<SkillPoint />}
									animationDuration={1000}>
									{moduleData.data.map((_: any, index: number) => (
										<Cell
											key={`cell-${index}`}
											fill={index < 3 ? "#fbbf24" : "#38bdf8"}
										/>
									))}
								</Scatter>
							</ScatterChart>
						</ResponsiveContainer>
					</motion.div>
				)}

				{/* QUERY 5: NICHE SKILLS (Ranked Animated Grid) */}
				{activeTab === "top_paying_skills" && (
					<motion.div
						key="niche-skills"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="grid grid-cols-1 md:grid-cols-2 gap-3">
						{moduleData.data.map((item: any, idx: number) => (
							<motion.div
								key={idx}
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.2, delay: idx * 0.05 }}
								className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800 flex justify-between items-center">
								<div className="flex items-center gap-3">
									<span className="text-xs font-mono px-2 py-1 bg-slate-800 text-slate-400 rounded">
										0{idx + 1}
									</span>
									<div>
										<div className="text-sm font-medium text-slate-200">
											{item.skill}
										</div>
										<div className="text-xs text-slate-500">
											{item.category}
										</div>
									</div>
								</div>
								<span className="text-sm font-semibold text-amber-400">
									{item.salary}
								</span>
							</motion.div>
						))}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};
