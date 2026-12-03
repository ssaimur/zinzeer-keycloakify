import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { CheckIcon } from "./Icons";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
    label: ReactNode;
    containerClassName?: string;
};

export function Checkbox({
    id,
    label,
    checked,
    defaultChecked = false,
    onChange,
    containerClassName = "",
    ...props
}: CheckboxProps) {
    const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
    const isChecked = checked !== undefined ? checked : uncontrolledChecked;

    return (
        <label htmlFor={id} className={`inline-flex items-center gap-2.5 cursor-pointer select-none ${containerClassName}`}>
            <input
                id={id}
                type="checkbox"
                checked={isChecked}
                onChange={event => {
                    if (checked === undefined) {
                        setUncontrolledChecked(event.target.checked);
                    }
                    onChange?.(event);
                }}
                className="peer sr-only"
                {...props}
            />
            <span
                aria-hidden="true"
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#221E1F] peer-focus-visible:ring-offset-2 ${
                    isChecked ? "bg-[#575556] border-[#575556] text-white" : "bg-white border-[#9CA3AF] text-transparent"
                }`}
            >
                <CheckIcon className="w-[11px] h-[11px]" />
            </span>
            <span className="text-[13px] text-[#7A7E85]">{label}</span>
        </label>
    );
}
