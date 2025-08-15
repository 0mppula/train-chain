import CircularTimer from './components/CircularTimer';

function App() {
	return (
		<main className="pb-32 overflow-x-auto mx-auto px-6 md:px-8 pt-6 lg:pt-12 flex flex-col items-center min-h-screen max-w-5xl space-y-4">
			<h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
				Train Chain
			</h1>

			<CircularTimer />
		</main>
	);
}

export default App;
