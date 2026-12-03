import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { AuthFooterLink, Button, OtpInput, ResendCodeTimer } from "../components";

export default function VerifyAccountOtp(
    props: PageProps<Extract<KcContext, { pageId: "verify-account-otp.ftl" }>, I18n>
) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, messagesPerField, phoneNumber, resendCooldownSeconds, changeNumberUrl } = kcContext;
    const { msg } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);

    const hasOtpError = messagesPerField.existsError("otp", "totp");
    const otpError = hasOtpError ? messagesPerField.getFirstError("otp", "totp") : undefined;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasOtpError}
            headerNode={msg("verifyAccountTitle")}
            displayInfo
            infoNode={
                <AuthFooterLink
                    prompt={msg("wrongNumberPrompt")}
                    linkText={msg("changeYourNumber")}
                    href={changeNumberUrl ?? url.loginUrl}
                />
            }
        >
            <form
                id="kc-verify-account-otp-form"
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

                <Button type="submit" name="verify" id="kc-verify" variant="primary" disabled={isSubmitting}>
                    {msg("doVerify")}
                </Button>
            </form>
        </Template>
    );
}
