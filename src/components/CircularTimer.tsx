import { useEffect, useState } from 'react';
import { cn } from '../lib/utils';

interface ICircularTimerProps {
	duration?: number;
	radius?: number;
	strokeWidth?: number;
	backgroundColor?: string;
	progressColor?: string;
}

const CircularTimer = ({
	duration = 10,
	radius = 28,
	strokeWidth = 5,
	backgroundColor = 'transparent',
	progressColor = 'text-primary',
}: ICircularTimerProps) => {
	const circumference = 2 * Math.PI * radius;
	const [timeLeft, setTimeLeft] = useState(duration);

	const svgSize = 2 * radius + 2 * strokeWidth;
	const center = radius + strokeWidth;

	useEffect(() => {
		const start = Date.now();
		let frame: number;

		const tick = () => {
			const elapsed = (Date.now() - start) / 1000;
			const remaining = Math.max(duration - elapsed, 0);
			setTimeLeft(remaining);

			if (remaining > 0) {
				frame = requestAnimationFrame(tick);
			}
		};

		frame = requestAnimationFrame(tick);

		return () => cancelAnimationFrame(frame);
	}, [duration]);

	const progress = (1 - timeLeft / duration) * circumference;

	return (
		<div className="relative flex flex-col items-center justify-center">
			<svg
				width={svgSize}
				height={svgSize}
				viewBox={`0 0 ${svgSize} ${svgSize}`}
				className="transform -rotate-90"
			>
				<circle
					className={cn(backgroundColor)}
					stroke={backgroundColor}
					strokeWidth={strokeWidth}
					fill="transparent"
					r={radius}
					cx={center}
					cy={center}
				/>

				<circle
					className={cn(progressColor)}
					stroke="currentColor"
					strokeWidth={strokeWidth}
					fill="transparent"
					r={radius}
					cx={center}
					cy={center}
					strokeDasharray={circumference}
					strokeDashoffset={circumference - progress}
				/>
			</svg>

			<span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-semibold">
				{Math.ceil(timeLeft)}
			</span>
		</div>
	);
};

export default CircularTimer;
