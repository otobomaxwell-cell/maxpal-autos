import { business } from "@/lib/business";
import { PhoneIcon } from "./icons";
import { CtaLink } from "./ui/Cta";

export function FinalCta() {
	return (
		<section id="final-cta" className="bg-dark py-14 text-dark-ink sm:py-20">
			<div className="mx-auto max-w-295 px-6">
				<p className="mb-3.5 font-mono text-[0.8125rem] font-semibold tracking-[0.14em] text-brand uppercase">
					Ready to Get Your Car Sorted?
				</p>
				<h2 className="mb-5 max-w-[22ch] text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.04]">
					Don&apos;t wait days if you need your vehicle repaired quickly.
				</h2>
				<p className="mb-9 max-w-[62ch] text-lg text-dark-ink-mute">
					Call now, tell us your vehicle registration, location and what is wrong with the
					vehicle, and we&apos;ll tell you the earliest available appointment.
				</p>

				<div className="flex flex-wrap items-center gap-6">
					<div className="flex items-center gap-3">
						<span className="flex h-11 w-11 items-center justify-center rounded-full border border-dark-line bg-dark-2 text-brand">
							<PhoneIcon className="size-4.5" />
						</span>
						<a
							href={business.phoneHref}
							className="focus-halo rounded-[3px] font-mono text-2xl font-semibold hover:text-brand"
						>
							{business.phoneDisplay}
						</a>
					</div>
					<CtaLink href="#appointment">Check Availability</CtaLink>
				</div>

				<p className="mt-14 border-t border-dark-line pt-6 font-mono text-[0.8125rem] tracking-[0.1em] text-dark-ink-mute uppercase">
					Workshop &amp; Mobile Mechanic &middot; Derby &middot; {business.postcode}
				</p>
			</div>
		</section>
	);
}
