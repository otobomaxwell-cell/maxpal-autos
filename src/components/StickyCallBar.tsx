import { business } from "@/lib/business";
import { PhoneIcon } from "./icons";

export function StickyCallBar() {
	return (
		<a
			href={business.phoneHref}
			className="focus-halo fixed right-0 bottom-0 left-0 z-40 flex items-center justify-center gap-2.5 border-t-2 border-brand-deep bg-brand px-5 py-3.5 font-display font-bold tracking-wide text-brand-ink uppercase sm:hidden"
		>
			<PhoneIcon className="size-4.5" />
			Call Now - {business.phoneDisplay}
		</a>
	);
}
