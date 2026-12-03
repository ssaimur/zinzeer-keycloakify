import type { ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { ButtonLink } from "./Button";
import { CheckIcon } from "./Icons";

export type StatusCardProps = {
    title: ReactNode;
    descriptionHtml?: string;
    description?: ReactNode;
    actionLabel?: ReactNode;
    actionHref?: string;
};

export function StatusCard({ title, descriptionHtml, description, actionLabel, actionHref }: StatusCardProps) {
    return (
        <div className="flex flex-col items-center text-center py-2">
            <div
                aria-hidden="true"
                className="w-12 h-12 rounded-full bg-[#221E1F] text-white flex items-center justify-center mb-5"
            >
                <CheckIcon className="w-6 h-6" />
            </div>

            <h1 id="kc-page-title" className="text-[22px] font-semibold text-[#221E1F] tracking-[-0.01em] mb-2.5">
                {title}
            </h1>

            {descriptionHtml ? (
                <p
                    className="text-[14px] leading-relaxed text-[#7A7E85] max-w-[270px] mb-7"
                    dangerouslySetInnerHTML={{
                        __html: kcSanitize(descriptionHtml)
                    }}
                />
            ) : (
                description && <p className="text-[14px] leading-relaxed text-[#7A7E85] max-w-[270px] mb-7">{description}</p>
            )}

            {actionHref && actionLabel && (
                <ButtonLink href={actionHref} variant="primary" fullWidth>
                    {actionLabel}
                </ButtonLink>
            )}
        </div>
    );
}
