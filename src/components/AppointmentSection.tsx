import { business } from "@/lib/business";
import { AppointmentForm } from "./AppointmentForm";
import { CtaLink } from "./ui/Cta";

export function AppointmentSection() {
	return (
		<section id="appointment" className="bg-surface py-14 text-ink sm:py-20">
			<div className="mx-auto max-w-295 px-6">
				<p className="mb-3.5 font-mono text-[0.8125rem] font-semibold tracking-[0.14em] text-brand-text uppercase">
					Need a Mechanic?
				</p>
				<h2 className="mb-5 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.04]">
					Tell Us What Your Vehicle Needs
				</h2>
				<p className="mb-9 max-w-[62ch] text-lg text-ink-mute">
					For the quickest response, call us and have your vehicle registration ready.
				</p>

				<div className="grid grid-cols-1 gap-px border border-line bg-line lg:grid-cols-[minmax(260px,1fr)_minmax(320px,1.4fr)]">
					<div className="flex flex-col justify-center bg-dark p-8 text-dark-ink sm:p-10">
						<p className="mb-3.5 font-mono text-[0.8125rem] font-semibold tracking-[0.14em] text-brand uppercase">
							Call Direct
						</p>
						<a
							href={business.phoneHref}
							className="focus-halo mb-3.5 rounded-[3px] font-mono text-3xl font-semibold hover:text-brand"
						>
							{business.phoneDisplay}
						</a>
						<p className="mb-7 text-dark-ink-mute">
							Have your vehicle registration ready when you call.
						</p>
						<CtaLink href={business.phoneHref}>Call Now</CtaLink>
					</div>

					<AppointmentForm />
				</div>
			</div>
		</section>
	);
}
