import { Link } from "react-router-dom";

export function Hero() {
	return (
		<main className="min-h-screen overflow-hidden bg-stainless pb-16 font-sans text-process-ink">
			<nav
				aria-label="Primary navigation"
				className="mx-auto flex w-full max-w-330 items-start justify-between px-6 py-7 sm:px-10 lg:px-20">
				<a
					href="/"
					className="group flex flex-col gap-0.5 font-semibold no-underline">
					<span>Daniel</span>
					<span className="text-xs font-normal text-graphite transition-colors group-hover:text-distillate-blue">
						data / process
					</span>
				</a>

				<div className="flex gap-5 text-xs sm:gap-10">
					<a
						href="#projects"
						className="underline-offset-8 transition-colors hover:text-distillate-blue focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
						Projects
					</a>
					<a
						href="#about"
						className="underline-offset-8 transition-colors hover:text-distillate-blue focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
						About
					</a>
					<a
						href="#contact"
						className="underline-offset-8 transition-colors hover:text-distillate-blue focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-4">
						Contact
					</a>
				</div>
			</nav>

			<section
				aria-labelledby="hero-heading"
				className="mx-auto grid w-full max-w-330 items-center gap-14 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[0.94fr_1.06fr] lg:gap-28 lg:px-20 lg:py-32">
				<div className="max-w-2xl">
					<p className="mb-6 text-xs font-semibold tracking-[0.06em] text-distillate-blue">
						Chemical engineering → data analytics
					</p>
					<h1
						id="hero-heading"
						className="max-w-[11ch] font-serif text-[clamp(3.5rem,6.2vw,6.7rem)] font-medium leading-[0.98] tracking-[-0.035em]">
						I think in processes. I&apos;m learning to apply that to data.
					</h1>
					<p className="mt-8 max-w-[49ch] text-base leading-[1.6] text-graphite sm:text-lg">
						Chemical engineering background, currently building data analytics
						skills — SQL, Python, and dashboarding tools like Power BI and
						Tableau.
					</p>
					<Link
						to="/projects"
						className="mt-9 inline-flex items-center gap-5 border-b border-process-ink pb-2 text-sm font-semibold transition-colors hover:border-distillate-blue hover:text-distillate-blue focus-visible:outline-2 focus-visible:outline-safety-amber focus-visible:outline-offset-5">
						<span>View selected work</span>
						<span
							aria-hidden="true"
							className="text-lg leading-none text-safety-amber">
							↘
						</span>
					</Link>
				</div>

				<div
					aria-label="A process trace moving from a measured input through analysis to a useful signal"
					className="min-w-0 overflow-hidden bg-process-ink p-4 text-stainless sm:p-6"
					role="img">
					<div className="flex justify-between text-xs tracking-[0.02em] text-stainless/65">
						<span>Current working model</span>
						<span>01 / 03</span>
					</div>
					<svg
						aria-hidden="true"
						className="mt-4 h-auto w-full overflow-hidden"
						fill="none"
						preserveAspectRatio="xMidYMid meet"
						viewBox="0 0 500 400">
						<defs>
							<pattern
								id="trace-grid"
								width="125"
								height="100"
								patternUnits="userSpaceOnUse">
								<path
									d="M 125 0 L 0 0 0 100"
									fill="none"
									stroke="#E7ECEA"
									strokeOpacity="0.08"
								/>
							</pattern>
						</defs>
						<rect
							x="0"
							y="16"
							width="500"
							height="350"
							fill="url(#trace-grid)"
						/>
						<path
							d="M38 280 L170 180 L310 230 L462 95"
							stroke="#3C8FA3"
							strokeWidth="2"
						/>
						<path
							d="M38 280 L170 180 L310 230 L462 95"
							stroke="#D6A72C"
							strokeDasharray="2 12"
							strokeWidth="5"
						/>
						<circle
							cx="38"
							cy="280"
							fill="#102A33"
							r="9"
							stroke="#D6A72C"
							strokeWidth="3"
						/>
						<circle
							cx="170"
							cy="180"
							fill="#102A33"
							r="9"
							stroke="#D6A72C"
							strokeWidth="3"
						/>
						<circle
							cx="310"
							cy="230"
							fill="#102A33"
							r="9"
							stroke="#D6A72C"
							strokeWidth="3"
						/>
						<circle
							cx="462"
							cy="95"
							fill="#102A33"
							r="9"
							stroke="#D6A72C"
							strokeWidth="3"
						/>
						<g
							fill="#E7ECEA"
							fillOpacity="0.7"
							fontFamily="IBM Plex Sans, sans-serif"
							fontSize="12">
							<text x="28" y="310">
								observe
							</text>
							<text x="158" y="160">
								analyze
							</text>
							<text x="442" y="76" textAnchor="end">
								act
							</text>
						</g>
						<g transform="translate(338 30)">
							<rect
								x="0"
								y="0"
								width="126"
								height="83"
								fill="#102A33"
								stroke="#D6A72C"
								strokeOpacity="0.8"
							/>
							<text
								x="12"
								y="21"
								fill="#E7ECEA"
								fillOpacity="0.6"
								fontFamily="IBM Plex Sans, sans-serif"
								fontSize="11">
								signal clarity
							</text>
							<text
								x="12"
								y="50"
								fill="#E7ECEA"
								fontFamily="IBM Plex Sans, sans-serif"
								fontSize="20"
								fontWeight="500">
								+ 24.8%
							</text>
							<rect
								x="12"
								y="65"
								width="102"
								height="4"
								fill="#E7ECEA"
								fillOpacity="0.15"
							/>
							<rect x="12" y="65" width="73" height="4" fill="#D6A72C" />
						</g>
						<text
							x="12"
							y="117"
							fill="#E7ECEA"
							fillOpacity="0.4"
							fontFamily="IBM Plex Sans, sans-serif"
							fontSize="10"
							transform="rotate(-90 12 117)">
							useful output
						</text>
						<text
							x="488"
							y="365"
							fill="#E7ECEA"
							fillOpacity="0.4"
							fontFamily="IBM Plex Sans, sans-serif"
							fontSize="10"
							textAnchor="end">
							time →
						</text>
					</svg>
					<p className="mt-3 max-w-[38ch] text-xs leading-[1.45] text-stainless/60">
						A measured input is only useful once it changes a decision.
					</p>
				</div>
			</section>

			<div className="mx-auto flex w-full max-w-330 flex-col gap-2 px-6 pb-8 text-xs text-graphite sm:flex-row sm:items-center sm:gap-5 sm:px-10 lg:px-20">
				<span>Based in the United States</span>
				<span
					aria-hidden="true"
					className="hidden h-px w-10 bg-safety-amber sm:block"
				/>
				<span>Open to analytical questions</span>
			</div>
		</main>
	);
}
