import { priorityIdealFor } from "@/lib/business";
import { TriangleIcon } from "./icons";
import { CtaLink } from "./ui/Cta";

export function PriorityUrgency() {
	return (
		<section id="priority" className="bg-bg pt-14 pb-0 text-ink sm:pt-24">
			<div className="mx-auto max-w-295 border-t-4 border-brand px-6 pb-14 sm:pb-16">
				<p className="mt-8 mb-3.5 font-mono text-[0.8125rem] font-semibold tracking-[0.14em] text-brand-text uppercase">
					Priority Mechanic Service in Derby
				</p>
				<h2 className="mb-5 max-w-[20ch] text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.04]">
					Priority Appointments for Urgent Repairs
				</h2>
				<p className="max-w-[62ch] text-lg text-ink-mute">
					We provide professional workshop and selected mobile mechanic services for Derby
					and the surrounding areas. Priority appointments are available for urgent
					problems, often with same-day or next-available scheduling.
				</p>
			</div>

			<div className="h-3 bg-[repeating-linear-gradient(135deg,#1a0000_0_16px,#ff242b_16px_32px)]" />

			<div className="bg-dark py-14 text-dark-ink sm:py-20">
				<div className="mx-auto max-w-295 px-6">
					<h3 className="mb-6 text-xl tracking-wide">Ideal for:</h3>
					<ul className="grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
						{priorityIdealFor.map((item) => (
							<li key={item} className="flex items-start gap-3 font-semibold">
								<TriangleIcon className="mt-0.5 h-[18px] w-[18px] flex-none text-brand" />
								{item}
							</li>
						))}
					</ul>

					<p className="mt-8 font-mono text-[0.9375rem] font-semibold text-brand">
						Priority appointments carry an additional priority charge.
					</p>

					<div className="mt-8">
						<CtaLink href="#appointment" variant="primary">
							Check Today&apos;s Availability
						</CtaLink>
					</div>
				</div>
			</div>

			<div className="h-3 bg-[repeating-linear-gradient(135deg,#1a0000_0_16px,#ff242b_16px_32px)]" />
		</section>
	);
}
