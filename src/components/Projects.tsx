import { motion } from "motion/react";
import { Link } from "react-router-dom";
import sqlProject1 from "../data/sqlProject1.json";
import sqlProject2 from "../data/sqlProject2.json";
import sqlProject3 from "../data/sqlProject3.json";

function ProjectTeaser({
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
				<p className="mt-5 text-sm leading-7 text-graphite">{insight}</p>
				<span className="mt-7 inline-block border-b border-process-ink pb-1 text-xs font-semibold text-process-ink">
					View project
				</span>
			</Link>
		</motion.div>
	);
}

export function Projects() {
	return (
		<section
			id="projects"
			className="bg-stainless px-6 py-20 font-sans text-process-ink sm:px-10 sm:py-28 lg:px-20">
			<div className="mx-auto max-w-330">
				<header className="max-w-2xl">
					<p className="text-xs font-semibold uppercase tracking-[0.08em] text-distillate-blue">
						Selected projects
					</p>
					<h2 className="mt-4 font-serif text-4xl leading-tight sm:text-6xl">
						A closer look at the work.
					</h2>
					<p className="mt-5 max-w-[62ch] text-base leading-7 text-graphite sm:text-lg">
						Three SQL case studies covering job-market intelligence, data
						cleaning, and petrochemical process efficiency.
					</p>
				</header>

				<div className="mt-10 grid gap-6 lg:grid-cols-2">
					<ProjectTeaser
						to="/projects/sql-job-market"
						title={sqlProject1.projectTitle}
						tag="PostgreSQL / CTEs & Joins"
						insight="A multi-query view of demand, compensation, employers, and specialized skills across the Data Analyst market."
					/>
					<ProjectTeaser
						to="/projects/sql-layoffs-cleaning"
						title={sqlProject2.projectTitle}
						tag={sqlProject2.tag}
						insight={sqlProject2.overview.summary}
					/>
					<ProjectTeaser
						to="/projects/sql-process-efficiency"
						title={sqlProject3.projectTitle}
						tag={sqlProject3.tag}
						insight={sqlProject3.overview.summary}
					/>
				</div>

				<Link
					to="/projects"
					className="mt-8 inline-block border-b border-process-ink pb-2 text-sm font-semibold transition-colors hover:border-distillate-blue hover:text-distillate-blue focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
					View all projects →
				</Link>
			</div>
		</section>
	);
}
