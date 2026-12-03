import { useState, type ReactNode, type SelectHTMLAttributes } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { ChevronDownIcon } from "./Icons";

export type SelectOption = {
    value: string;
    label: string;
};

export type SelectInputProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> & {
    label: ReactNode;
    options: readonly SelectOption[];
    placeholder?: string;
    leftIcon?: ReactNode;
    error?: string;
    errorId?: string;
    containerClassName?: string;
};

export function SelectInput({
    id,
    label,
    options,
    placeholder,
    leftIcon,
    error,
    errorId,
    containerClassName = "",
    className = "",
    value,
    defaultValue = "",
    onChange,
    ...props
}: SelectInputProps) {
    const [uncontrolledValue, setUncontrolledValue] = useState(String(defaultValue));
    const currentValue = value !== undefined ? String(value) : uncontrolledValue;
    const isEmpty = currentValue === "";
    const hasError = Boolean(error);
    const resolvedErrorId = errorId ?? (id ? `${id}-error` : undefined);

    return (
        <div className={containerClassName}>
            <label htmlFor={id} className="block text-[14px] font-medium text-[#221E1F] mb-2">
                {label}
            </label>
            <div
                className={`relative h-[48px] rounded-full border px-4 flex items-center gap-3 bg-white transition-colors ${
                    hasError
                        ? "border-red-600 focus-within:border-red-600 focus-within:ring-1 focus-within:ring-red-600"
                        : "border-[#B8BCC2] focus-within:border-[#221E1F] focus-within:ring-1 focus-within:ring-[#221E1F]"
                }`}
            >
                {leftIcon && <span className="text-[#9CA3AF] shrink-0 flex items-center">{leftIcon}</span>}
                <select
                    id={id}
                    value={value !== undefined ? value : currentValue}
                    onChange={event => {
                        if (value === undefined) {
                            setUncontrolledValue(event.target.value);
                        }
                        onChange?.(event);
                    }}
                    aria-invalid={hasError || undefined}
                    aria-describedby={hasError && resolvedErrorId ? resolvedErrorId : undefined}
                    className={`w-full appearance-none bg-transparent pr-6 text-[14px] outline-none cursor-pointer ${
                        isEmpty ? "text-[#9CA3AF]" : "text-[#221E1F]"
                    } ${className}`}
                    {...props}
                >
                    {placeholder && (
                        <option value="" disabled={props.required}>
                            {placeholder}
                        </option>
                    )}
                    {options.map(option => (
                        <option key={option.value} value={option.value} className="text-[#221E1F]">
                            {option.label}
                        </option>
                    ))}
                </select>
                <span className="pointer-events-none absolute right-4 text-[#9CA3AF] flex items-center">
                    <ChevronDownIcon />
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
