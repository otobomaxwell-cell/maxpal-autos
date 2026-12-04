import { whyUs } from "@/lib/business";
import { CheckIcon } from "./icons";

export function WhyUs() {
	return (
		<section id="why-us" className="bg-dark py-14 text-dark-ink sm:py-20">
			<div className="mx-auto max-w-295 px-6">
				<p className="mb-3.5 font-mono text-[0.8125rem] font-semibold tracking-[0.14em] text-brand uppercase">
					Why Customers Choose Us
				</p>
				<h2 className="mb-9 max-w-[24ch] text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.04]">
					Straightforward repairs, straightforward pricing.
				</h2>

				<ul className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
					{whyUs.map((item) => (
						<li key={item} className="flex items-start gap-3.5">
							<CheckIcon className="mt-0.5 h-[22px] w-[22px] flex-none text-brand" />
							<span className="font-medium">{item}</span>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
