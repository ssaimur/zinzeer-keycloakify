import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Button, OtpInput } from "../components";

export default function LoginOtp(props: PageProps<Extract<KcContext, { pageId: "login-otp.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { otpLogin, url, messagesPerField } = kcContext;
    const { msg } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);

    const hasOtpError = messagesPerField.existsError("totp");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasOtpError}
            headerNode={msg("verifyAccountTitle")}
        >
            <form
                id="kc-otp-login-form"
                action={url.loginAction}
                onSubmit={() => {
                    setIsSubmitting(true);
                    return true;
                }}
                method="post"
            >
                {otpLogin.userOtpCredentials.length > 1 && (
                    <div className="mb-5 space-y-2">
                        {otpLogin.userOtpCredentials.map((otpCredential, index) => (
                            <label
                                key={otpCredential.id}
                                htmlFor={`kc-otp-credential-${index}`}
                                className="h-[46px] rounded-full border border-[#B8BCC2] px-4 flex items-center gap-3 cursor-pointer hover:border-[#221E1F] transition-colors"
                            >
                                <input
                                    id={`kc-otp-credential-${index}`}
                                    type="radio"
                                    name="selectedCredentialId"
                                    value={otpCredential.id}
                                    defaultChecked={otpCredential.id === otpLogin.selectedCredentialId}
                                    className="accent-[#221E1F]"
                                />
                                <span className="text-sm font-medium text-[#221E1F]">{otpCredential.userLabel}</span>
                            </label>
                        ))}
                    </div>
                )}

                <div className="mb-7">
                    <OtpInput
                        id="otp"
                        name="otp"
                        label={msg("enterOtpLabel")}
                        subtitle={msg("loginOtpOneTime")}
                        autoFocus
                        error={hasOtpError ? messagesPerField.get("totp") : undefined}
                    />
                </div>

                <div id="kc-form-buttons">
                    <Button type="submit" name="login" id="kc-login" variant="primary" disabled={isSubmitting}>
                        {msg("doVerify")}
                    </Button>
                </div>
            </form>
        </Template>
    );
}
