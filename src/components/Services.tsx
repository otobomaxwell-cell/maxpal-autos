import type { ComponentType } from "react";
import { serviceCategories } from "@/lib/business";
import {
	BrakeIcon,
	DropIcon,
	GearIcon,
	ScanIcon,
	SnowIcon,
	SpringIcon,
	TyreIcon,
	VanIcon,
	WaveIcon,
	type IconProps,
} from "./icons";

const iconByCategory: Record<string, ComponentType<IconProps>> = {
	brakes: BrakeIcon,
	suspension: SpringIcon,
	drivetrain: GearIcon,
	servicing: DropIcon,
	tyres: TyreIcon,
	aircon: SnowIcon,
	electronics: WaveIcon,
	diagnostics: ScanIcon,
};

export function Services() {
	return (
		<section id="services" className="bg-surface py-14 text-ink sm:py-20">
			<div className="mx-auto max-w-295 px-6">
				<p className="mb-3.5 font-mono text-[0.8125rem] font-semibold tracking-[0.14em] text-brand-text uppercase">
					What We Do
				</p>
				<h2 className="mb-9 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.04]">
					Our Services
				</h2>

				<div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
					{serviceCategories.map((category) => {
						const Icon = iconByCategory[category.id];
						return (
							<div key={category.id} className="bg-surface p-6">
								<div className="mb-3.5 flex h-9 w-9 items-center justify-center border-t-[3px] border-brand pt-2 text-brand-deep">
									<Icon className="h-6 w-6" />
								</div>
								<h3 className="mb-1.5 text-[1.0625rem] tracking-wide">
									{category.title}
								</h3>
								<p className="text-[0.9375rem] text-ink-mute">
									{category.items.join(" · ")}
								</p>
							</div>
						);
					})}

					<div className="bg-dark p-6 text-dark-ink">
						<div className="mb-3.5 flex h-9 w-9 items-center justify-center border-t-[3px] border-brand pt-2 text-brand">
							<VanIcon className="h-6 w-6" />
						</div>
						<h3 className="mb-1.5 text-[1.0625rem] tracking-wide text-dark-ink">
							Mobile Mechanic
						</h3>
						<p className="text-[0.9375rem] text-dark-ink-mute">
							Selected repairs at your home, workplace or vehicle location. Call with
							your registration, location and problem to check suitability.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
