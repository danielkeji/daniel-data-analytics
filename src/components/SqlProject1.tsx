import { useState } from "react";
import sqlProject1 from "../data/sqlProject1.json";
import { SQLVisualInsight } from "./SQLVisualInsight";

type CardView = "Visual Insight" | "SQL Query";
type ActiveModuleTab =
	| "demand"
	| "roles"
	| "companies"
	| "optimal"
	| "top_paying_skills";

const moduleTabs: Array<{ id: ActiveModuleTab; label: string; icon: string }> =
	[
		{ id: "demand", label: "Demand", icon: "📊" },
		{ id: "roles", label: "Roles", icon: "💰" },
		{ id: "companies", label: "Employers", icon: "🏢" },
		{ id: "optimal", label: "Optimal Skills", icon: "🎯" },
		{ id: "top_paying_skills", label: "Top-Paying Niche Skills", icon: "🚀" },
	];

const sqlProject = {
	title: sqlProject1.projectTitle,
	tag: "PostgreSQL / CTEs & Joins",
	insight:
		"A multi-query view of demand, compensation, employers, and specialized skills across the Data Analyst market.",
};

function SqlProjectCard() {
	const [view, setView] = useState<CardView>("Visual Insight");
	const [queryOpen, setQueryOpen] = useState(false);
	const [activeTab, setActiveTab] = useState<ActiveModuleTab>("demand");
	const [copied, setCopied] = useState(false);
	const currentModule = sqlProject1.modules.find(
		(module) => module.id === activeTab,
	);
	const activeModuleIndex = moduleTabs.findIndex(({ id }) => id === activeTab);
	const activeQuery = currentModule?.query ?? "";

	const copyQuery = async () => {
		await navigator.clipboard.writeText(activeQuery);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1800);
	};

	return (
		<article className="border border-graphite/20 p-5 sm:p-7">
			<div className="flex min-h-32 flex-col justify-between gap-8">
				<div className="flex gap-4 border-b border-graphite/20 text-xs">
					{(["Visual Insight", "SQL Query"] as CardView[]).map((option) => (
						<button
							key={option}
							type="button"
							aria-pressed={view === option}
							onClick={() => setView(option)}
							className={`-mb-px border-b-2 pb-3 transition-colors focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4 ${
								view === option
									? "border-distillate-blue text-process-ink"
									: "border-transparent text-graphite hover:text-distillate-blue"
							}`}>
							{option}
						</button>
					))}
				</div>
			</div>

			<div className="mt-6">
				{view === "Visual Insight" ? (
					<div className="space-y-7">
						<div
							className="flex max-w-full gap-1 overflow-x-auto border border-graphite/20 bg-process-ink p-1"
							role="tablist"
							aria-label="Job market analysis views">
							{moduleTabs.map(({ id, label, icon }) => (
								<button
									key={id}
									type="button"
									role="tab"
									aria-selected={activeTab === id}
									onClick={() => {
										setActiveTab(id);
										setQueryOpen(true);
									}}
									className={`shrink-0 px-3 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-2 ${
										activeTab === id
											? "bg-stainless text-process-ink"
											: "text-stainless hover:bg-stainless/10"
									}`}>
									{icon} {label}
								</button>
							))}
						</div>
						<p className="max-w-[48ch] text-sm leading-7 text-graphite">
							{currentModule?.summary ?? sqlProject.insight}
						</p>
						<SQLVisualInsight
							activeTab={activeTab}
							moduleData={currentModule}
						/>
					</div>
				) : null}

				<div className="mt-7 border border-graphite/20 bg-process-ink p-4">
					<div className="flex items-center justify-between gap-4">
						<button
							type="button"
							aria-expanded={queryOpen}
							onClick={() => setQueryOpen((isOpen) => !isOpen)}
							className="text-xs font-semibold text-stainless hover:text-safety-amber focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
							{queryOpen
								? "Collapse Query"
								: `Show Query ${activeModuleIndex + 1}`}
						</button>
						<button
							type="button"
							onClick={copyQuery}
							className="border-b border-stainless pb-1 text-xs font-semibold text-stainless hover:border-safety-amber hover:text-safety-amber focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
							{copied ? "Copied" : "Copy Query"}
						</button>
					</div>
					{queryOpen && (
						<pre className="mt-4 overflow-x-auto border-t border-graphite/20 pt-4 text-xs leading-6 text-stainless">
							<code>{activeQuery}</code>
						</pre>
					)}
				</div>
			</div>
		</article>
	);
}

export function SqlProject1() {
	return (
		<section
			id="sql-project-1"
			className="bg-stainless px-6 py-24 font-sans text-process-ink sm:px-10 sm:py-32 lg:px-20">
			<div className="mx-auto max-w-330">
				<div className="max-w-3xl">
					<p className="mb-5 text-xs font-semibold tracking-[0.08em] text-distillate-blue">
						SQL PROJECT 01
					</p>
					<h2 className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-6xl">
						{sqlProject.title}
					</h2>
					<p className="mt-5 text-sm leading-7 text-graphite sm:text-base">
						{sqlProject.insight}
					</p>
				</div>
				<p className="mt-8 text-xs text-distillate-blue">{sqlProject.tag}</p>

				<div className="mt-8">
					<SqlProjectCard />
				</div>
			</div>
		</section>
	);
}
