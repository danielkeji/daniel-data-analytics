import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { ProjectsOverview } from "./components/ProjectsOverview";
import { SqlJobMarketDetail } from "./pages/SqlJobMarketDetail";
import { SqlLayoffsDetail } from "./pages/SqlLayoffsDetail";
import { SqlProcessDetail } from "./pages/SqlProcessDetail";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function HomePage() {
	return (
		<>
			<Hero />
			<Projects />
		</>
	);
}

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/projects" element={<ProjectsOverview />} />
				<Route
					path="/projects/sql-job-market"
					element={<SqlJobMarketDetail />}
				/>
				<Route
					path="/projects/sql-layoffs-cleaning"
					element={<SqlLayoffsDetail />}
				/>
				<Route
					path="/projects/sql-process-efficiency"
					element={<SqlProcessDetail />}
				/>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
