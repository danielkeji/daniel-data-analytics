import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import sqlProject1 from "../data/sqlProject1.json";
import sqlProject2 from "../data/sqlProject2.json";
import sqlProject3 from "../data/sqlProject3.json";

type ToolTab = "SQL" | "Python" | "Excel" | "Tableau & Power BI";

const toolTabs: ToolTab[] = ["SQL", "Python", "Excel", "Tableau & Power BI"];

function ComingSoonCard() {
	return (
		<div className="border border-graphite/20 bg-stainless px-6 py-14 text-center">
			<p className="text-sm text-graphite">
				Coming soon — an integrated project combining multiple tools
			</p>
		</div>
	);
}

function ProjectCard({
	to,
	title,
	tag,
	insight,
}: {
	to: string;
	title: string;
	tag: string;
	insight: string;
}) {
	return (
		<motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
			<Link
				to={to}
				className="block border border-graphite/20 bg-stainless p-6 transition-colors hover:border-distillate-blue focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4 sm:p-8">
				<p className="text-xs text-distillate-blue">{tag}</p>
				<h3 className="mt-4 font-serif text-2xl leading-tight text-process-ink sm:text-3xl">
					{title}
				</h3>
				<p className="mt-5 max-w-[52ch] text-sm leading-7 text-graphite">
					{insight}
				</p>
				<span className="mt-7 inline-block border-b border-process-ink pb-1 text-xs font-semibold text-process-ink">
					View project
				</span>
			</Link>
		</motion.div>
	);
}

export function ProjectsOverview() {
	const [activeTool, setActiveTool] = useState<ToolTab>("SQL");

	return (
		<main className="min-h-screen bg-stainless px-6 py-20 font-sans text-process-ink sm:px-10 sm:py-28 lg:px-20">
			<div className="mx-auto max-w-330">
				<header className="max-w-3xl">
					<Link
						to="/"
						className="text-xs font-semibold uppercase tracking-[0.08em] text-distillate-blue hover:text-process-ink focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
						Home
					</Link>
					<h1 className="mt-6 font-serif text-5xl leading-tight tracking-[-0.02em] sm:text-7xl">
						Selected Projects
					</h1>
					<p className="mt-5 max-w-[62ch] text-base leading-7 text-graphite sm:text-lg">
						A focused collection of analytical work, from data preparation and
						exploration to market intelligence.
					</p>
				</header>

				<section className="mt-20" aria-labelledby="end-to-end-heading">
					<h2
						id="end-to-end-heading"
						className="font-serif text-3xl sm:text-4xl">
						End-to-End Projects
					</h2>
					<p className="mt-3 max-w-[58ch] text-sm leading-7 text-graphite">
						Integrated case studies combining multiple tools and analytical
						methods.
					</p>
					<div className="mt-8">
						<ComingSoonCard />
					</div>
				</section>

				<section className="mt-24" aria-labelledby="showcases-heading">
					<h2
						id="showcases-heading"
						className="font-serif text-3xl sm:text-4xl">
						Tool-Specific Showcases
					</h2>
					<div
						role="tablist"
						aria-label="Showcase tools"
						className="mt-8 flex max-w-full gap-6 overflow-x-auto border-b border-graphite/20">
						{toolTabs.map((tool) => (
							<button
								key={tool}
								type="button"
								role="tab"
								aria-selected={activeTool === tool}
								onClick={() => setActiveTool(tool)}
								className={`shrink-0 border-b-2 px-1 pb-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4 ${activeTool === tool ? "border-distillate-blue font-semibold text-process-ink" : "border-transparent text-graphite hover:text-distillate-blue"}`}>
								{tool}
							</button>
						))}
					</div>

					<div className="mt-8" role="tabpanel">
						{activeTool === "SQL" ? (
							<div className="grid gap-6 lg:grid-cols-2">
								<ProjectCard
									to="/projects/sql-job-market"
									title={sqlProject1.projectTitle}
									tag="PostgreSQL / CTEs & Joins"
									insight="A multi-query view of demand, compensation, employers, and specialized skills across the Data Analyst market."
								/>
								<ProjectCard
									to="/projects/sql-layoffs-cleaning"
									title={sqlProject2.projectTitle}
									tag={sqlProject2.tag}
									insight={sqlProject2.overview.summary}
								/>
								<ProjectCard
									to="/projects/sql-process-efficiency"
									title={sqlProject3.projectTitle}
									tag={sqlProject3.tag}
									insight={sqlProject3.overview.summary}
								/>
							</div>
						) : (
							<ComingSoonCard />
						)}
					</div>
				</section>
			</div>
		</main>
	);
}
