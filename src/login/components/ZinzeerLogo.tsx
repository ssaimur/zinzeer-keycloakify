/**
 * Zinzeer brand lockup: dark charcoal circular emblem with stylized vertical-bar
 * lightning mark paired with the lowercase "zinzeer" wordmark.
 */
export function ZinzeerLogo({ className = "" }: { className?: string }) {
    return (
        <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
            <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
            >
                <circle cx="20" cy="20" r="19" fill="#221E1F" />
                {/* Vertical center stem */}
                <path
                    d="M21 5.5L18.2 34.5"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                />
                {/* Stylized lightning / Z crossbar */}
                <path
                    d="M15 13.5L26 15.8L13.8 22.6L24.8 25.4"
                    stroke="#FFFFFF"
                    strokeWidth="3.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <span className="text-[31px] font-bold tracking-[-0.03em] leading-none text-[#221E1F]">
                zinzeer
            </span>
        </div>
    );
}
