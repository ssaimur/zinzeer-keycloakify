import type { ReactNode } from "react";

export type AuthFooterLinkProps = {
    prompt: ReactNode;
    linkText: ReactNode;
    href: string;
    tabIndex?: number;
};

export function AuthFooterLink({ prompt, linkText, href, tabIndex }: AuthFooterLinkProps) {
    return (
        <div className="flex flex-col items-center">
            <p className="text-[14px] text-[#6B7078] m-0">{prompt}</p>
            <a
                tabIndex={tabIndex}
                href={href}
                className="mt-1.5 inline-block text-[15px] font-semibold text-[#221E1F] hover:underline"
            >
                {linkText}
            </a>
        </div>
    );
}
