import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
    primary: "bg-[#221E1F] hover:bg-[#332E30] active:bg-[#171415] text-white",
    outline: "border border-[#D4D8DF] bg-white hover:bg-[#F7F9FB] text-[#221E1F]"
};

const BASE_CLASSES =
    "h-[48px] rounded-full text-[15px] font-medium inline-flex items-center justify-center gap-2 px-5 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#221E1F] focus-visible:ring-offset-2";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    fullWidth?: boolean;
};

export function Button({
    variant = "primary",
    fullWidth = true,
    className = "",
    type = "button",
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

export type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant?: ButtonVariant;
    fullWidth?: boolean;
};

export function ButtonLink({
    variant = "primary",
    fullWidth = true,
    className = "",
    children,
    ...props
}: ButtonLinkProps) {
    return (
        <a
            className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${fullWidth ? "w-full" : ""} no-underline ${className}`}
            {...props}
        >
            {children}
        </a>
    );
}
