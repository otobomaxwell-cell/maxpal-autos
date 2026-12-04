import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { business } from "@/lib/business";
import { gtmId } from "@/lib/gtm";

export function Footer() {
  return (
    <footer className="bg-dark text-dark-ink-mute border-dark-line border-t py-7">
      <div className="mx-auto flex max-w-295 flex-wrap justify-between gap-x-6 gap-y-2.5 px-6 text-[0.8125rem]">
        <span>
          &copy; {new Date().getFullYear()} {business.name}. All rights
          reserved.
        </span>
        <div className="flex items-center gap-5">
          <Link
            href="/privacy"
            className="hover:text-dark-ink focus-halo rounded-[3px]"
          >
            Privacy Policy
          </Link>
          {gtmId && (
            <CookieSettingsButton className="hover:text-dark-ink focus-halo cursor-pointer rounded-[3px]" />
          )}
          <span>{business.postcode}, Derby</span>
        </div>
      </div>
    </footer>
  );
}
