import { useRef, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { CalendarIcon } from "./Icons";

export type DateInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
    label: ReactNode;
    placeholder?: string;
    leftIcon?: ReactNode;
    error?: string;
    errorId?: string;
    containerClassName?: string;
};

export function DateInput({
    id,
    label,
    placeholder = "Pick a date",
    leftIcon,
    error,
    errorId,
    containerClassName = "",
    value,
    defaultValue = "",
    onChange,
    ...props
}: DateInputProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [uncontrolledValue, setUncontrolledValue] = useState(String(defaultValue));
    const currentValue = value !== undefined ? String(value) : uncontrolledValue;
    const hasError = Boolean(error);
    const resolvedErrorId = errorId ?? (id ? `${id}-error` : undefined);

    const openPicker = () => {
        const input = inputRef.current;
        if (!input) return;
        input.focus();
        if (typeof input.showPicker === "function") {
            try {
                input.showPicker();
            } catch {
                // Fallback to native focus when showPicker requires direct gesture
            }
        }
    };

    return (
        <div className={containerClassName}>
            <label htmlFor={id} className="block text-[14px] font-medium text-[#221E1F] mb-2">
                {label}
            </label>
            <div
                onClick={openPicker}
                className={`relative h-[48px] rounded-full border px-4 flex items-center gap-3 bg-white transition-colors cursor-pointer ${
                    hasError
                        ? "border-red-600 focus-within:border-red-600 focus-within:ring-1 focus-within:ring-red-600"
                        : "border-[#B8BCC2] focus-within:border-[#221E1F] focus-within:ring-1 focus-within:ring-[#221E1F]"
                }`}
            >
                {leftIcon && <span className="text-[#9CA3AF] shrink-0 flex items-center">{leftIcon}</span>}
                <span className={`w-full text-[14px] select-none ${currentValue ? "text-[#221E1F]" : "text-[#9CA3AF]"}`}>
                    {currentValue || placeholder}
                </span>
                <input
                    ref={inputRef}
                    id={id}
                    type="date"
                    value={value !== undefined ? value : currentValue}
                    onChange={event => {
                        if (value === undefined) {
                            setUncontrolledValue(event.target.value);
                        }
                        onChange?.(event);
                    }}
                    aria-invalid={hasError || undefined}
                    aria-describedby={hasError && resolvedErrorId ? resolvedErrorId : undefined}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    {...props}
                />
                <span className="pointer-events-none text-[#9CA3AF] shrink-0 flex items-center">
                    <CalendarIcon />
                </span>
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
