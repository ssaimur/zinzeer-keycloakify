import { useState, type ReactNode } from "react";
import { TextInput, type TextInputProps } from "./TextInput";
import { EyeIcon, EyeOffIcon, LockIcon } from "./Icons";

export type PasswordInputProps = Omit<TextInputProps, "type" | "rightAdornment"> & {
    showPasswordLabel: string;
    hidePasswordLabel: string;
    toggleTabIndex?: number;
    leftIcon?: ReactNode;
};

export function PasswordInput({
    id,
    showPasswordLabel,
    hidePasswordLabel,
    toggleTabIndex,
    leftIcon = <LockIcon />,
    ...props
}: PasswordInputProps) {
    const [isRevealed, setIsRevealed] = useState(false);

    return (
        <TextInput
            id={id}
            type={isRevealed ? "text" : "password"}
            leftIcon={leftIcon}
            rightAdornment={
                <button
                    type="button"
                    tabIndex={toggleTabIndex}
                    aria-label={isRevealed ? hidePasswordLabel : showPasswordLabel}
                    aria-controls={id}
                    onClick={() => setIsRevealed(prev => !prev)}
                    className="p-1 -mr-1 text-[#9CA3AF] hover:text-[#221E1F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#221E1F] rounded-full"
                >
                    {isRevealed ? <EyeIcon /> : <EyeOffIcon />}
                </button>
            }
            {...props}
        />
    );
}
