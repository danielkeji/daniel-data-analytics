import { Link } from "react-router-dom";
import { SqlProject2 } from "../components/SqlProject2";

export function SqlLayoffsDetail() {
	return (
		<main className="min-h-screen bg-stainless px-6 py-16 font-sans text-process-ink sm:px-10 lg:px-20">
			<div className="mx-auto max-w-330">
				<Link
					to="/projects"
					className="text-sm text-distillate-blue transition-colors hover:text-process-ink focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
					← Back to all projects
				</Link>
				<div className="mt-8">
					<SqlProject2 />
				</div>
			</div>
		</main>
	);
}
