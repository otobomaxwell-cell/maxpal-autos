import { business } from "@/lib/business";
import { PhoneIcon, PinIcon, TargetIcon, WrenchIcon } from "./icons";
import { CtaLink } from "./ui/Cta";

const chips = [
	{ icon: PinIcon, label: `Based in Derby - ${business.postcode}` },
	{
		icon: TargetIcon,
		label: `Serving customers within approx. ${business.serviceRadiusMiles} miles`,
	},
	{ icon: WrenchIcon, label: "Workshop & selected mobile repairs" },
] as const;

export function Hero() {
	return (
		<section
			id="hero"
			className="bg-dark pt-16 pb-14 text-dark-ink sm:pt-24 sm:pb-20"
			style={{
				backgroundImage:
					"repeating-linear-gradient(120deg, rgba(255,255,255,0.028) 0px, rgba(255,255,255,0.028) 2px, transparent 2px, transparent 34px)",
			}}
		>
			<div className="mx-auto max-w-295 px-6">
				<p className="mb-3.5 font-mono text-[0.8125rem] font-semibold tracking-[0.14em] text-brand uppercase">
					{business.tagline} &middot; Workshop &amp; Mobile Service &middot; Derby
				</p>
				<h1 className="max-w-[16ch] text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02]">
					Need Your Car Repaired Quickly?
				</h1>
				<p className="mt-4.5 max-w-[40ch] text-xl text-dark-ink-mute">
					Priority appointments available when you can&apos;t wait days for a repair.
				</p>

				<div className="mt-9 flex flex-wrap items-center gap-6">
					<div className="flex items-center gap-3">
						<span className="flex h-11 w-11 items-center justify-center rounded-full border border-dark-line bg-dark-2 text-brand">
							<PhoneIcon className="h-[18px] w-[18px]" />
						</span>
						<a
							href={business.phoneHref}
							className="focus-halo rounded-[3px] font-mono text-2xl font-semibold hover:text-brand sm:text-[1.75rem]"
						>
							{business.phoneDisplay}
						</a>
					</div>
					<CtaLink href="#appointment">Check Availability</CtaLink>
				</div>

				<div className="mt-12 flex flex-wrap gap-3.5">
					{chips.map(({ icon: Icon, label }) => (
						<span
							key={label}
							className="inline-flex items-center gap-2.5 rounded-full border border-dark-line bg-dark-2 px-3.5 py-2 text-sm text-dark-ink-mute"
						>
							<Icon className="h-[18px] w-[18px] text-brand" />
							{label}
						</span>
					))}
				</div>
			</div>
		</section>
	);
}
