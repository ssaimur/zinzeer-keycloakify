import { useRef, useState, type ClipboardEvent, type KeyboardEvent, type ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";

export type OtpInputProps = {
    id?: string;
    name: string;
    label: ReactNode;
    subtitle?: ReactNode;
    length?: number;
    value?: string;
    defaultValue?: string;
    onChange?: (code: string) => void;
    error?: string;
    autoFocus?: boolean;
};

export function OtpInput({
    id = "otp",
    name,
    label,
    subtitle,
    length = 6,
    value,
    defaultValue = "",
    onChange,
    error,
    autoFocus = false
}: OtpInputProps) {
    const [uncontrolledCode, setUncontrolledCode] = useState(defaultValue.replace(/\D/g, "").slice(0, length));
    const currentCode = (value !== undefined ? value : uncontrolledCode).replace(/\D/g, "").slice(0, length);
    const digits = Array.from({ length }, (_, index) => currentCode[index] ?? "");
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
    const hasError = Boolean(error);

    const updateCode = (nextDigits: string[]) => {
        const nextCode = nextDigits.join("");
        if (value === undefined) {
            setUncontrolledCode(nextCode);
        }
        onChange?.(nextCode);
    };

    const focusIndex = (index: number) => {
        const clamped = Math.max(0, Math.min(length - 1, index));
        inputRefs.current[clamped]?.focus();
        inputRefs.current[clamped]?.select();
    };

    const handleDigitChange = (index: number, raw: string) => {
        const cleaned = raw.replace(/\D/g, "");
        if (!cleaned) {
            const next = [...digits];
            next[index] = "";
            updateCode(next);
            return;
        }

        const next = [...digits];
        if (cleaned.length === 1) {
            next[index] = cleaned;
            updateCode(next);
            if (index < length - 1) {
                focusIndex(index + 1);
            }
            return;
        }

        // Handle multi-digit autofill / fast input
        for (let offset = 0; offset < cleaned.length && index + offset < length; offset++) {
            next[index + offset] = cleaned[offset];
        }
        updateCode(next);
        focusIndex(Math.min(length - 1, index + cleaned.length));
    };

    const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Backspace") {
            if (digits[index]) {
                const next = [...digits];
                next[index] = "";
                updateCode(next);
                event.preventDefault();
            } else if (index > 0) {
                const next = [...digits];
                next[index - 1] = "";
                updateCode(next);
                focusIndex(index - 1);
                event.preventDefault();
            }
        } else if (event.key === "ArrowLeft" && index > 0) {
            event.preventDefault();
            focusIndex(index - 1);
        } else if (event.key === "ArrowRight" && index < length - 1) {
            event.preventDefault();
            focusIndex(index + 1);
        }
    };

    const handlePaste = (index: number, event: ClipboardEvent<HTMLInputElement>) => {
        const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
        if (!pasted) return;
        event.preventDefault();
        const next = [...digits];
        const start = pasted.length >= length ? 0 : index;
        for (let offset = 0; offset < pasted.length && start + offset < length; offset++) {
            next[start + offset] = pasted[offset];
        }
        updateCode(next);
        focusIndex(Math.min(length - 1, start + pasted.length));
    };

    const renderGroup = (indices: number[]) => (
        <div className="inline-flex">
            {indices.map((index, pos) => {
                const isFirst = pos === 0;
                const isLast = pos === indices.length - 1;

                return (
                    <input
                        key={index}
                        ref={el => {
                            inputRefs.current[index] = el;
                        }}
                        id={index === 0 ? id : `${id}-${index}`}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={index === 0 ? length : 1}
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        autoFocus={autoFocus && index === 0}
                        aria-label={`OTP digit ${index + 1}`}
                        aria-invalid={hasError || undefined}
                        value={digits[index]}
                        onChange={e => handleDigitChange(index, e.target.value)}
                        onKeyDown={e => handleKeyDown(index, e)}
                        onPaste={e => handlePaste(index, e)}
                        className={`w-[42px] sm:w-[46px] h-[48px] text-center text-[17px] font-semibold text-[#221E1F] bg-white border outline-none transition-colors focus:z-10 focus:relative ${
                            isFirst ? "rounded-l-lg" : "-ml-px"
                        } ${isLast ? "rounded-r-lg" : ""} ${
                            hasError
                                ? "border-red-600 focus:border-red-600 focus:ring-1 focus:ring-red-600"
                                : "border-[#D4D8DF] focus:border-[#221E1F] focus:ring-1 focus:ring-[#221E1F]"
                        }`}
                    />
                );
            })}
        </div>
    );

    const midpoint = Math.floor(length / 2);
    const leftGroup = Array.from({ length: midpoint }, (_, i) => i);
    const rightGroup = Array.from({ length: length - midpoint }, (_, i) => midpoint + i);

    return (
        <div>
            <label htmlFor={id} className="block text-[14px] font-medium text-[#221E1F]">
                {label}
            </label>
            {subtitle && <p className="mt-1 mb-5 text-[12.5px] text-[#7A7E85]">{subtitle}</p>}

            <input type="hidden" name={name} value={currentCode} />

            <div className="flex items-center justify-center gap-3">
                {renderGroup(leftGroup)}
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#221E1F] shrink-0" />
                {renderGroup(rightGroup)}
            </div>

            {hasError && error && (
                <span
                    id={`${id}-error`}
                    aria-live="polite"
                    className="mt-2.5 block text-center text-xs text-red-600"
                    dangerouslySetInnerHTML={{
                        __html: kcSanitize(error)
                    }}
                />
            )}
        </div>
    );
}
