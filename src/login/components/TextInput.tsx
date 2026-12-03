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
    const isReadOnly = Boolean(props.readOnly);
    const resolvedErrorId = errorId ?? (id ? `${id}-error` : undefined);

    return (
        <div className={containerClassName}>
            <label htmlFor={id} className="block text-[14px] font-medium text-[#221E1F] mb-2">
                {label}
            </label>
            <div
                className={`h-[48px] rounded-full border px-4 flex items-center gap-3 transition-colors ${
                    isReadOnly ? "bg-[#F5F7FA]" : "bg-white"
                } ${
                    hasError
                        ? "border-red-600 focus-within:border-red-600 focus-within:ring-1 focus-within:ring-red-600"
                        : isReadOnly
                          ? "border-[#D4D8DF]"
                          : "border-[#B8BCC2] focus-within:border-[#221E1F] focus-within:ring-1 focus-within:ring-[#221E1F]"
                }`}
            >
                {leftIcon && <span className="text-[#9CA3AF] shrink-0 flex items-center">{leftIcon}</span>}
                <input
                    id={id}
                    aria-invalid={hasError || undefined}
                    aria-describedby={hasError && resolvedErrorId ? resolvedErrorId : undefined}
                    className={`w-full bg-transparent text-[14px] placeholder:text-[#9CA3AF] outline-none ${
                        isReadOnly ? "text-[#6B7078] cursor-not-allowed" : "text-[#221E1F]"
                    } ${className}`}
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
