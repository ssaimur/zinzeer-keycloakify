import { useState, type ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";

export type RadioOption = {
    value: string;
    label: ReactNode;
};

export type RadioGroupProps = {
    id?: string;
    name: string;
    label: ReactNode;
    options: readonly RadioOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    error?: string;
    containerClassName?: string;
};

export function RadioGroup({
    id,
    name,
    label,
    options,
    value,
    defaultValue = "",
    onChange,
    error,
    containerClassName = ""
}: RadioGroupProps) {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const currentValue = value !== undefined ? value : uncontrolledValue;
    const hasError = Boolean(error);

    const handleSelect = (nextValue: string) => {
        if (value === undefined) {
            setUncontrolledValue(nextValue);
        }
        onChange?.(nextValue);
    };

    return (
        <div className={containerClassName} role="radiogroup" aria-labelledby={id ? `${id}-label` : undefined}>
            <span id={id ? `${id}-label` : undefined} className="block text-[14px] font-medium text-[#221E1F] mb-2">
                {label}
            </span>
            <div className="grid grid-cols-2 gap-3">
                {options.map(option => {
                    const isSelected = currentValue === option.value;
                    const inputId = `${id ?? name}-${option.value}`;

                    return (
                        <label
                            key={option.value}
                            htmlFor={inputId}
                            className={`h-[48px] rounded-full border px-4 flex items-center gap-3 bg-white cursor-pointer select-none transition-colors ${
                                isSelected
                                    ? "border-[#221E1F] text-[#221E1F]"
                                    : hasError
                                      ? "border-red-600 text-[#9CA3AF]"
                                      : "border-[#B8BCC2] text-[#9CA3AF] hover:border-[#8D929A]"
                            }`}
                        >
                            <input
                                id={inputId}
                                type="radio"
                                name={name}
                                value={option.value}
                                checked={isSelected}
                                onChange={() => handleSelect(option.value)}
                                className="peer sr-only"
                            />
                            <span
                                aria-hidden="true"
                                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#221E1F] peer-focus-visible:ring-offset-2 ${
                                    isSelected ? "border-[#221E1F]" : "border-[#9CA3AF]"
                                }`}
                            >
                                {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-[#221E1F]" />}
                            </span>
                            <span className={`text-[14px] ${isSelected ? "font-medium text-[#221E1F]" : "text-[#9CA3AF]"}`}>
                                {option.label}
                            </span>
                        </label>
                    );
                })}
            </div>
            {hasError && error && (
                <span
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
