import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { AuthFooterLink, Button, PhoneIcon, TextInput } from "../components";

export default function LoginResetPassword(
    props: PageProps<Extract<KcContext, { pageId: "login-reset-password.ftl" }>, I18n>
) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, realm, auth, messagesPerField } = kcContext;
    const { msg, msgStr } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);

    const hasUsernameError = messagesPerField.existsError("username");
    const registrationAllowed = realm.registrationAllowed !== false && Boolean(url.registrationUrl);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasUsernameError}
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
                id="kc-reset-password-form"
                action={url.loginAction}
                method="post"
                onSubmit={() => {
                    setIsSubmitting(true);
                    return true;
                }}
            >
                <TextInput
                    containerClassName="mb-7"
                    id="username"
                    name="username"
                    type="tel"
                    inputMode="tel"
                    label={msg("mobileNumberTitleLabel")}
                    leftIcon={<PhoneIcon />}
                    placeholder={msgStr("mobileNumberPlaceholder")}
                    defaultValue={auth.attemptedUsername ?? ""}
                    autoComplete="username"
                    autoFocus
                    error={hasUsernameError ? messagesPerField.get("username") : undefined}
                    errorId="input-error-username"
                />

                <div id="kc-form-buttons">
                    <Button type="submit" variant="primary" disabled={isSubmitting}>
                        {msg("doNext")}
                    </Button>
                </div>
            </form>
        </Template>
    );
}
