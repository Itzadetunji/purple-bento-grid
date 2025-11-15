import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";

export const App = () => {
	const timelineRef = useRef<GSAPTimeline>(null);
	const [isOpen, setIsOpen] = useState(false);

	useGSAP(() => {
		const tl = gsap.timeline();
		tl.fromTo(
			"#sphere",
			{
				opacity: 0,
				scale: 0.9,
			},
			{
				opacity: 1,
				scale: 1,
				duration: 1,
				ease: "power2.out",
			},
		);

		tl.fromTo(
			"#bento-1",
			{
				xPercent: -100,
				opacity: 0.8,
			},
			{
				xPercent: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power1.out",
			},
			"-=0.5",
		);

		tl.fromTo(
			"#bento-8",
			{
				xPercent: 100,
				opacity: 0.8,
			},
			{
				xPercent: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power1.out",
			},
			"-=0.5",
		);

		tl.fromTo(
			"#bento-9",
			{
				yPercent: 100,
				opacity: 0.8,
			},
			{
				yPercent: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power1.out",
			},
			"-=0.5",
		);

		tl.fromTo(
			"#bento-3",
			{
				yPercent: -100,
				opacity: 0.8,
			},
			{
				yPercent: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power1.out",
			},
			"-=0.5",
		);

		tl.fromTo(
			"#bento-4",
			{
				xPercent: 100,
				opacity: 0.8,
			},
			{
				xPercent: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power1.out",
			},
			"-=0.5",
		);

		tl.fromTo(
			"#bento-5",
			{
				xPercent: -100,
				opacity: 0.8,
			},
			{
				xPercent: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power1.out",
			},
			"-=0.5",
		);

		tl.fromTo(
			"#bento-6",
			{
				yPercent: 100,
				opacity: 0.8,
			},
			{
				yPercent: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power1.out",
			},
			"-=0.5",
		);

		tl.fromTo(
			"#bento-2",
			{
				yPercent: -100,
				opacity: 0.8,
			},
			{
				yPercent: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power1.out",
			},
			"-=0.5",
		);

		tl.fromTo(
			"#bento-7",
			{
				yPercent: 100,
				opacity: 0.8,
			},
			{
				yPercent: 0,
				opacity: 1,
				duration: 0.75,
				ease: "power1.out",
			},
			"-=0.5",
		);
	});

	const initCursorAnimation = () => {
		const bentoCard = document.getElementById("bento-4");

		// Create the animation timeline
		const timeline = gsap.timeline({ paused: true });

		timeline
			.fromTo(
				"#cursor-1",
				{
					x: 82,
				},
				{
					x: 0, // Move left cursor to the left
					duration: 0.75,
					ease: "power2.out",
				},
				0,
			)
			.fromTo(
				"#cursor-2",
				{
					x: -82,
				},
				{
					x: 0, // Move right cursor to the right
					duration: 0.75,
					ease: "power2.out",
				},
				0,
			)
			.fromTo(
				"#cursor-text",
				{ scaleX: 0, opacity: 0 },
				{
					opacity: 1,
					scaleX: 1,
					duration: 0.75,
					ease: "power2.out",
				},
				0,
			);

		// Click handler
		let hasPlayed = false;

		bentoCard?.addEventListener("click", () => {
			if (!hasPlayed) {
				timeline.play();
				hasPlayed = true;
			} else {
				timeline.reverse();
				hasPlayed = false;
			}
		});
	};

	const handleToggle = () => {
		// Create timeline on first click
		if (!timelineRef.current) {
			timelineRef.current = gsap
				.timeline({ paused: true })
				.to("#magic-toggle-span", {
					flex: 1,
				})
				.to(
					"#magic-toggle",
					{
						duration: 0.5,
						ease: "power1.inOut",
					},
					0,
				);
		}

		// Toggle animation direction
		if (isOpen) {
			timelineRef.current.reverse();
		} else {
			timelineRef.current.play();
		}

		setIsOpen(!isOpen);
	};

	useEffect(() => {
		initCursorAnimation();

		return () => {
			// Optional: cleanup if component unmounts
			const timeline = gsap.globalTimeline.getChildren();
			timeline.forEach((tl) => {
				tl.kill();
			});
		};
	}, []);

	return (
		<div className="h-dvh flex flex-col bg-[#03061C]">
			<main className="flex-1 m-8 grid grid-cols-24 grid-rows-32 gap-7 overflow-hidden">
				<figure
					className="border border-white/5 rounded-3xl col-span-6 overflow-hidden relative row-span-16 flex flex-col"
					id="bento-1"
				>
					<img
						src="/images/bento-1.png"
						alt="bento-1"
						className="size-full absolute object-cover"
					/>

					<div className="relative p-8 flex flex-col gap-5 justify-between flex-1">
						<div className="flex flex-col gap-5">
							<img src="/images/logo.svg" alt="logo" className="size-fit" />
							<p className="text-transparent bg-clip-text bg-linear-to-br from-white to-[#AA9CFC] font-semibold text-4xl leading-snug">
								Effortless <br /> Prompt <br /> Perfection
							</p>
						</div>

						<div className="">
							<p className="text-[#E6E3FF] text-lg font-bold">14 days trial</p>
							<p className="text-[#ACA0E4]">after - $5/month</p>
						</div>
					</div>
				</figure>
				<figure
					className="rounded-3xl col-span-12 overflow-hidden relative row-span-16 flex flex-col"
					id="bento-2"
				>
					<img
						src="/images/bento-2.png"
						alt="bento-1"
						className="size-full absolute"
					/>

					<div className="relative p-8 flex flex-col gap-4 items-center flex-1">
						<img src="/images/logo-2.svg" alt="logo" className="w-32 h-7" />
						<p className="text-[#FAF9FF] font-semibold text-6xl text-center leading-14">
							Your AI Prompt <br /> Companion
						</p>
					</div>
				</figure>
				<figure
					className="rounded-3xl col-span-6 overflow-hidden relative row-span-6 grid place-content-center"
					id="bento-3"
				>
					<img
						src="/images/bento-3.png"
						alt="bento-1"
						className="size-full absolute"
					/>

					<div className="relative rounded-full flex items-center border-[#5B4B89]/45 border bg-black/15 w-33 h-18 shadow-[inset_0_0_23.61px_0_rgba(0,0,0,0.3)] text-white p-2">
						<div id="magic-toggle-span" />
						<button
							type="button"
							className="grid place-content-center cursor-pointer size-14 bg-radial-[at_-100%_75%] from-[#FFDAA3] via-[#E27F5A] to-[#691616] to-100% rounded-full overflow-hidden relative border border-white/23"
							onClick={handleToggle}
							id="magic-toggle"
						>
							<img
								src="/images/noise.png"
								className="absolute opacity-10"
								alt=""
							/>
							<img src="/images/ai-magic.svg" className="relative" alt="" />
						</button>
					</div>
				</figure>
				<figure
					className="rounded-3xl col-span-6 overflow-hidden relative row-span-10 grid place-content-center"
					id="bento-4"
				>
					<img
						src="/images/bento-4.png"
						alt="bento-1"
						className="size-full absolute"
					/>

					<div className="relative flex flex-col items-center gap-5">
						<p className="bg-linear-to-r from-[#F5F1FF] to-[#6633EE] bg-clip-text text-transparent text-6xl font-semibold opactiy-80">
							25M
						</p>

						<button
							type="button"
							className="flex items-center cursor-pointer"
							id="cursor-container"
						>
							<img src="/images/cursor.svg" id="cursor-1" alt="" />
							<p
								className="bg-linear-to-r from-[#B294FF]/20 to-[#4F2BAC]/20 px-4 -mx-1 self-stretch grid text-[#B2A1FD] place-content-center"
								id="cursor-text"
							>
								created prompts
							</p>
							<img src="/images/cursor.svg" id="cursor-2" alt="" />
						</button>
					</div>
				</figure>
				<figure
					className="rounded-3xl col-span-6 overflow-hidden relative row-span-10 grid place-content-center"
					id="bento-5"
				>
					<img
						src="/images/bento-5.png"
						alt="bento-1"
						className="size-full absolute"
					/>

					<div className="relative flex flex-col items-center gap-5">
						<div className="flex flex-col gap-3">
							<p className="bg-linear-to-r from-[#FFB266] via-[#E9766F] to-[#C04350] bg-clip-text text-transparent text-6xl font-semibold opactiy-80">
								12K
							</p>
							<p className="text-[#B2A1FD] text-lg">happy users</p>
						</div>
						<img src="/images/avatars.png" className="w-36 h-14.5" alt="" />
					</div>
				</figure>
				<figure
					className="rounded-3xl col-span-6 overflow-hidden relative row-span-16 flex flex-col justify-end "
					id="bento-6"
				>
					<img
						src="/images/bento-6.png"
						alt="bento-1"
						className="size-full absolute"
					/>
					<div className="relative flex flex-col gap-3 pb-7 px-8">
						<div className="grid place-content-center size-14 bg-radial-[at_-100%_75%] from-[#FFDAA3] via-[#E27F5A] to-[#691616] to-100% rounded-full overflow-hidden relative border border-white/23">
							<img src="/images/branching.svg" className="relative" alt="" />
						</div>
						<div className="flex flex-col gap-1">
							<p className="text-white font-bold">Branching Paths </p>
							<p className="text-[#ACA0E4]">
								Explore multiple prompt directions with branching.
							</p>
						</div>
					</div>
				</figure>
				<figure
					className="rounded-3xl col-span-6 overflow-hidden relative row-span-16 flex flex-col justify-end "
					id="bento-7"
				>
					<img
						src="/images/bento-7.png"
						alt="bento-1"
						className="size-full absolute"
					/>
					<div className="relative flex flex-col gap-3 pb-7 px-8">
						<div className="grid place-content-center size-14 bg-radial-[at_-100%_75%] from-[#BBA5F4] to-[#5F33D6] to-100% rounded-full overflow-hidden relative border border-white/23">
							<img src="/images/keyword.svg" className="relative" alt="" />
						</div>
						<div className="flex flex-col gap-1">
							<p className="text-white font-bold">Keyword Enhancer </p>
							<p className="text-[#ACA0E4]">
								Boost your prompt precision with keywords.
							</p>
						</div>
					</div>
				</figure>
				<figure
					className="border border-white/5 rounded-3xl col-span-6 overflow-hidden relative row-span-16 flex flex-col"
					id="bento-8"
				>
					<img
						src="/images/bento-8.png"
						alt="bento-1"
						className="size-full absolute"
					/>
					<div className="relative flex flex-col flex-1 py-7 px-8 gap-4 justify-between gap-10">
						<div className="relative flex flex-col gap-3">
							<div className="flex flex-col gap-1">
								<p className="text-white font-bold">Prompt templates</p>
								<p className="text-[#ACA0E4]">
									Use pre-made templates to jumpstart creativity.
								</p>
							</div>
						</div>
						<div className="flex-1">
							<img
								src="/images/group-prompt-templates.png"
								className="h-full"
								alt=""
							/>
						</div>
					</div>
				</figure>
				<figure
					className="rounded-3xl col-span-6 overflow-hidden relative row-span-6 grid place-content-center"
					id="bento-9"
				>
					<img
						src="/images/bento-9.png"
						alt="bento-1"
						className="size-full absolute"
					/>
					<div className="relative rounded-full border-[#5B4B89]/45 border bg-black/15 h-18 shadow-[inset_0_0_23.61px_0_rgba(0,0,0,0.3)] text-white p-2 flex">
						<div className="grid place-content-center size-full bg-radial-[at_-100%_175%] from-[#BBA5F4]  to-[#5F33D6] to-100% rounded-full overflow-hidden relative border border-white/23">
							<img
								src="/images/noise.png"
								className="absolute opacity-10"
								alt=""
							/>
							<div className="relative flex items-center gap-1 px-8">
								<img src="/images/magic.svg" className="relative" alt="" />
								<p>Generate</p>
							</div>
						</div>
					</div>
				</figure>
				<img
					src="/images/sphere.png"
					className="fixed left-1/2 top-1/2 -translate-1/2 size-85"
					alt=""
					id="sphere"
				/>
			</main>
		</div>
	);
};
