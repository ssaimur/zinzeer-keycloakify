import { useEffect, useState, type ReactNode } from "react";

export type ResendCodeTimerProps = {
    initialSeconds?: number;
    resendInLabel: ReactNode;
    resendLabel: ReactNode;
    onResend?: () => void;
    buttonType?: "button" | "submit";
    buttonName?: string;
    buttonValue?: string;
    className?: string;
};

function formatSeconds(totalSeconds: number): string {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function ResendCodeTimer({
    initialSeconds = 30,
    resendInLabel,
    resendLabel,
    onResend,
    buttonType = "button",
    buttonName,
    buttonValue,
    className = ""
}: ResendCodeTimerProps) {
    const [secondsLeft, setSecondsLeft] = useState(Math.max(0, initialSeconds));

    useEffect(() => {
        setSecondsLeft(Math.max(0, initialSeconds));
    }, [initialSeconds]);

    useEffect(() => {
        if (secondsLeft <= 0) return;

        const timer = window.setInterval(() => {
            setSecondsLeft(prev => (prev <= 1 ? 0 : prev - 1));
        }, 1000);

        return () => window.clearInterval(timer);
    }, [secondsLeft]);

    const handleClick = () => {
        if (buttonType === "button") {
            setSecondsLeft(Math.max(0, initialSeconds));
        }
        onResend?.();
    };

    return (
        <div className={`flex justify-end mt-3.5 mb-7 ${className}`}>
            {secondsLeft > 0 ? (
                <span className="text-[12.5px] text-[#7A7E85]" aria-live="polite">
                    {resendInLabel}{" "}
                    <span className="font-semibold text-[#221E1F] tabular-nums">{formatSeconds(secondsLeft)}</span>
                </span>
            ) : (
                <button
                    type={buttonType}
                    name={buttonName}
                    value={buttonValue}
                    formNoValidate={buttonType === "submit" ? true : undefined}
                    onClick={handleClick}
                    className="text-[12.5px] font-semibold text-[#221E1F] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#221E1F] rounded"
                >
                    {resendLabel}
                </button>
            )}
        </div>
    );
}
