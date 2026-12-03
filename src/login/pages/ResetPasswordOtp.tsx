import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { AuthFooterLink, Button, OtpInput, ResendCodeTimer } from "../components";

export default function ResetPasswordOtp(
    props: PageProps<Extract<KcContext, { pageId: "reset-password-otp.ftl" }>, I18n>
) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, realm, messagesPerField, phoneNumber, resendCooldownSeconds } = kcContext;
    const { msg } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);

    const hasOtpError = messagesPerField.existsError("otp", "totp");
    const otpError = hasOtpError ? messagesPerField.getFirstError("otp", "totp") : undefined;
    const registrationAllowed = realm?.registrationAllowed !== false && Boolean(url.registrationUrl);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasOtpError}
            headerNode={msg("emailForgotTitle")}
            displayInfo={registrationAllowed}
            infoNode={
                registrationAllowed ? (
                    <AuthFooterLink
                        prompt={msg("noAccount")}
                        linkText={msg("doRegister")}
                        href={url.registrationUrl ?? url.loginUrl}
                    />
                ) : null
            }
        >
            <form
                id="kc-reset-password-otp-form"
                action={url.loginAction}
                method="post"
                onSubmit={() => {
                    setIsSubmitting(true);
                    return true;
                }}
            >
                <OtpInput
                    id="otp"
                    name="otp"
                    label={msg("enterOtpLabel")}
                    subtitle={
                        <>
                            {msg("enterCodeSentTo")} {phoneNumber ?? ""}
                        </>
                    }
                    autoFocus
                    error={otpError}
                />

                <ResendCodeTimer
                    initialSeconds={resendCooldownSeconds ?? 15}
                    resendInLabel={msg("resendCodeIn")}
                    resendLabel={msg("resendCode")}
                    buttonType="submit"
                    buttonName="resend"
                    buttonValue="true"
                />

                <Button type="submit" name="submit" id="kc-reset-password-otp" variant="primary" disabled={isSubmitting}>
                    {msg("doResetPassword")}
                </Button>
            </form>
        </Template>
    );
}
