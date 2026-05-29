import React from "react"

const AnimatedBackground = () => {
	return (
		<div className="fixed inset-0 pointer-events-none z-0">
			{/* ── Dark cinematic base ─────────────────────────────── */}
			<div
				className="absolute inset-0"
				style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0d0d0d 100%)' }}
			/>

			{/* ── Ambient amber glow — center ─────────────────────── */}
			<div
				className="absolute rounded-full"
				style={{
					width: 900,
					height: 900,
					top: '50%',
					left: '50%',
					transform: 'translate(-50%, -50%)',
					background: 'radial-gradient(circle, rgba(180,100,20,0.07) 0%, transparent 65%)',
				}}
			/>

			{/* ── Ambient blob — bottom left ──────────────────────── */}
			<div
				className="absolute bottom-0 left-0 rounded-full"
				style={{
					width: 500,
					height: 500,
					background: 'radial-gradient(circle, rgba(100,60,10,0.05) 0%, transparent 70%)',
				}}
			/>

			{/* ── Ambient blob — top right ────────────────────────── */}
			<div
				className="absolute top-0 right-0 rounded-full"
				style={{
					width: 420,
					height: 420,
					background: 'radial-gradient(circle, rgba(60,40,10,0.04) 0%, transparent 70%)',
				}}
			/>

			{/* ── Grid lines (like WelcomeScreen) ─────────────────── */}
			<div className="absolute inset-0 overflow-hidden">
				{/* Horizontal lines */}
				{[1, 2, 3, 4, 5, 6].map((i) => (
					<div
						key={`h-${i}`}
						className="absolute left-0 right-0"
						style={{
							top: `${(i / 7) * 100}%`,
							height: '1px',
							background: 'linear-gradient(to right, transparent 0%, rgba(255,255,255,0.035) 20%, rgba(255,255,255,0.035) 80%, transparent 100%)',
						}}
					/>
				))}
				{/* Vertical lines */}
				{[1, 2, 3, 4, 5, 6].map((i) => (
					<div
						key={`v-${i}`}
						className="absolute top-0 bottom-0"
						style={{
							left: `${(i / 7) * 100}%`,
							width: '1px',
							background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.035) 20%, rgba(255,255,255,0.035) 80%, transparent 100%)',
						}}
					/>
				))}
			</div>

			{/* ── Corner brackets ──────────────────────────────────── */}
			<div className="absolute inset-5 hidden sm:block">
				<div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/10" />
				<div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10" />
				<div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/10" />
				<div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/10" />
			</div>

			{/* ── Film grain ───────────────────────────────────────── */}
			<div
				className="absolute inset-0 opacity-[0.035]"
				style={{
					backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
					backgroundSize: '128px 128px',
				}}
			/>
		</div>
	)
}

export default AnimatedBackground
