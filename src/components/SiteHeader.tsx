import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/business";
import { PhoneIcon } from "./icons";
import { CtaLink } from "./ui/Cta";

export function SiteHeader() {
	return (
		<header className="sticky top-0 z-50 border-b border-line bg-surface">
			<div className="mx-auto flex max-w-295 items-center justify-between gap-4 px-6 py-3">
				<Link
					href="/"
					aria-label={`${business.name} - Home`}
					className="focus-halo flex min-w-0 items-center gap-3 rounded-[3px] text-ink"
				>
					<Image
						src="/assets/maxpal-wordmark.png"
						alt=""
						width={1301}
						height={128}
						className="h-3 w-auto flex-none sm:h-5"
						priority
					/>
				</Link>

				<div className="hidden flex-none items-center gap-5 sm:flex">
					<a
						href={business.phoneHref}
						className="focus-halo flex items-center gap-2 rounded-[3px] text-[0.9375rem] font-semibold whitespace-nowrap text-ink-mute hover:text-brand-text"
					>
						<PhoneIcon className="size-4.5 text-brand-deep" />
						{business.phoneDisplay}
					</a>
					<CtaLink href="/#appointment" size="sm">
						Book Now
					</CtaLink>
				</div>
			</div>
		</header>
	);
}
