import { business, reviews } from "@/lib/business";
import { StarIcon } from "./icons";
import { CtaLink } from "./ui/Cta";

export function Reviews() {
	return (
		<section id="reviews" className="bg-bg py-14 text-ink sm:py-20">
			<div className="mx-auto max-w-295 px-6">
				<p className="mb-3.5 font-mono text-[0.8125rem] font-semibold tracking-[0.14em] text-brand-text uppercase">
					Customer Reviews
				</p>
				<h2 className="mb-9 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.04]">
					What Derby drivers are saying
				</h2>

				<div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
					{reviews.map((review, index) => (
						<div
							key={index}
							className={`rounded-[3px] border bg-surface p-6 ${
								review.isPlaceholder
									? "border-dashed border-error/60"
									: "border-line"
							}`}
						>
							{review.isPlaceholder && (
								<p className="mb-3 font-mono text-[0.6875rem] font-semibold tracking-[0.1em] text-error uppercase">
									Placeholder – replace before launch
								</p>
							)}
							<div className="mb-3.5 flex gap-0.5 text-brand-deep">
								{Array.from({ length: 5 }).map((_, starIndex) => (
									<StarIcon key={starIndex} className="size-4.5" />
								))}
							</div>
							<p className="mb-4 text-[1.0625rem]">&ldquo;{review.quote}&rdquo;</p>
							<p className="font-mono text-sm text-ink-mute">&mdash; {review.name}</p>
						</div>
					))}
				</div>

				<div className="mt-8 flex justify-center">
					<CtaLink href={business.googleReviewsHref} variant="outline" external>
						See Our Google Reviews
					</CtaLink>
				</div>
			</div>
		</section>
	);
}
