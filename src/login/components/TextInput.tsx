import type { InputHTMLAttributes, ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";

export type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
    label: ReactNode;
    leftIcon?: ReactNode;
    rightAdornment?: ReactNode;
    error?: string;
    errorId?: string;
    containerClassName?: string;
};

export function TextInput({
    id,
    label,
    leftIcon,
    rightAdornment,
    error,
    errorId,
    containerClassName = "",
    className = "",
    ...props
}: TextInputProps) {
    const hasError = Boolean(error);
    const resolvedErrorId = errorId ?? (id ? `${id}-error` : undefined);

    return (
        <div className={containerClassName}>
            <label htmlFor={id} className="block text-[14px] font-medium text-[#221E1F] mb-2">
                {label}
            </label>
            <div
                className={`h-[48px] rounded-full border px-4 flex items-center gap-3 bg-white transition-colors ${
                    hasError
                        ? "border-red-600 focus-within:border-red-600 focus-within:ring-1 focus-within:ring-red-600"
                        : "border-[#B8BCC2] focus-within:border-[#221E1F] focus-within:ring-1 focus-within:ring-[#221E1F]"
                }`}
            >
                {leftIcon && <span className="text-[#9CA3AF] shrink-0 flex items-center">{leftIcon}</span>}
                <input
                    id={id}
                    aria-invalid={hasError || undefined}
                    aria-describedby={hasError && resolvedErrorId ? resolvedErrorId : undefined}
                    className={`w-full bg-transparent text-[14px] text-[#221E1F] placeholder:text-[#9CA3AF] outline-none ${className}`}
                    {...props}
                />
                {rightAdornment && <span className="shrink-0 flex items-center">{rightAdornment}</span>}
            </div>
            {hasError && error && (
                <span
                    id={resolvedErrorId}
                    aria-live="polite"
                    className="mt-1.5 block pl-4 text-xs text-red-600"
                    dangerouslySetInnerHTML={{
                        __html: kcSanitize(error)
                    }}
                />
            )}
        </div>
    );
}
