import { useState, type FormEvent, type KeyboardEvent } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { AuthFooterLink, Button, OtpInput, ResendCodeTimer } from "../components";

export default function OtpForm(props: PageProps<Extract<KcContext, { pageId: "otp-form.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, realm, messagesPerField, flowType, phoneNumber, resendCooldownSeconds, changeNumberUrl } = kcContext;
    const { msg } = i18n;

    const [otpCode, setOtpCode] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isOtpComplete = otpCode.length === 6;
    const isResetPassword = flowType === "reset-password";
    const hasOtpError = messagesPerField.existsError("otp", "totp");
    const otpError = hasOtpError ? messagesPerField.getFirstError("otp", "totp") : undefined;
    const registrationAllowed = realm?.registrationAllowed !== false && Boolean(url.registrationUrl);
    const resolvedChangeNumberUrl = changeNumberUrl ?? url.loginRestartFlowUrl ?? url.loginUrl;

    const trimmedPhone = phoneNumber?.trim();
    const otpSubtitle = trimmedPhone ? (
        <>
            {msg("enterCodeSentTo")} {trimmedPhone}
        </>
    ) : (
        msg("enterCodeSentFallback")
    );

    const handleFormKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
        if (event.key === "Enter" && (event.target as HTMLElement | null)?.tagName === "INPUT") {
            event.preventDefault();
            if (isOtpComplete && !isSubmitting) {
                const primaryBtn = event.currentTarget.querySelector<HTMLButtonElement>("button[data-primary-submit='true']");
                primaryBtn?.click();
            }
        }
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        if (submitter?.name !== "resendAction" && !isOtpComplete) {
            event.preventDefault();
            return;
        }
        setIsSubmitting(true);
    };

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasOtpError}
            headerNode={isResetPassword ? msg("emailForgotTitle") : msg("verifyAccountTitle")}
            displayInfo={isResetPassword ? registrationAllowed : true}
            infoNode={
                isResetPassword ? (
                    registrationAllowed ? (
                        <AuthFooterLink
                            prompt={msg("noAccount")}
                            linkText={msg("doRegister")}
                            href={url.registrationUrl ?? url.loginUrl}
                        />
                    ) : null
                ) : (
                    <AuthFooterLink
                        prompt={msg("wrongNumberPrompt")}
                        linkText={msg("changeYourNumber")}
                        href={resolvedChangeNumberUrl}
                    />
                )
            }
        >
            <form
                id={isResetPassword ? "kc-reset-password-otp-form" : "kc-verify-account-otp-form"}
                action={url.loginAction}
                method="post"
                onKeyDown={handleFormKeyDown}
                onSubmit={handleSubmit}
            >
                <OtpInput
                    id="otp"
                    name="otp"
                    label={msg("enterOtpLabel")}
                    subtitle={otpSubtitle}
                    value={otpCode}
                    onChange={setOtpCode}
                    autoFocus
                    error={otpError}
                />

                <ResendCodeTimer
                    initialSeconds={resendCooldownSeconds ?? 30}
                    resendInLabel={msg("resendCodeIn")}
                    resendLabel={msg("resendCode")}
                    buttonType="submit"
                    buttonName="resendAction"
                    buttonValue="true"
                />

                {isResetPassword ? (
                    <Button
                        type="submit"
                        name="submit"
                        id="kc-reset-password-otp"
                        data-primary-submit="true"
                        variant="primary"
                        disabled={isSubmitting || !isOtpComplete}
                    >
                        {msg("doResetPassword")}
                    </Button>
                ) : (
                    <Button
                        type="submit"
                        name="verify"
                        id="kc-verify"
                        data-primary-submit="true"
                        variant="primary"
                        disabled={isSubmitting || !isOtpComplete}
                    >
                        {msg("doVerify")}
                    </Button>
                )}
            </form>
        </Template>
    );
}
