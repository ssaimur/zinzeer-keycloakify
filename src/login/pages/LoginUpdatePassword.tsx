import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { AuthFooterLink, Button, PasswordInput } from "../components";

export default function LoginUpdatePassword(
    props: PageProps<Extract<KcContext, { pageId: "login-update-password.ftl" }>, I18n>
) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, messagesPerField, isAppInitiatedAction } = kcContext;
    const { msg, msgStr } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);

    const hasPasswordError = messagesPerField.existsError("password");
    const hasConfirmError = messagesPerField.existsError("password-confirm");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasPasswordError && !hasConfirmError}
            headerNode={msg("updatePasswordTitle")}
            displayInfo
            infoNode={
                <AuthFooterLink
                    prompt={msg("alreadyHaveAccount")}
                    linkText={msg("loginHere")}
                    href={url.loginUrl}
                />
            }
        >
            <form
                id="kc-passwd-update-form"
                action={url.loginAction}
                method="post"
                onSubmit={() => {
                    setIsSubmitting(true);
                    return true;
                }}
            >
                <PasswordInput
                    containerClassName="mb-5"
                    id="password-new"
                    name="password-new"
                    label={msg("registerPasswordLabel")}
                    placeholder={msgStr("newPasswordPlaceholder")}
                    autoFocus
                    autoComplete="new-password"
                    showPasswordLabel={msgStr("showPassword")}
                    hidePasswordLabel={msgStr("hidePassword")}
                    error={hasPasswordError ? messagesPerField.get("password") : undefined}
                    errorId="input-error-password"
                />

                <PasswordInput
                    containerClassName="mb-7"
                    id="password-confirm"
                    name="password-confirm"
                    label={msg("confirmPasswordLabel")}
                    placeholder={msgStr("confirmPasswordPlaceholder")}
                    autoComplete="new-password"
                    showPasswordLabel={msgStr("showPassword")}
                    hidePasswordLabel={msgStr("hidePassword")}
                    error={hasConfirmError ? messagesPerField.get("password-confirm") : undefined}
                    errorId="input-error-password-confirm"
                />

                <div id="kc-form-buttons" className="space-y-3">
                    <Button type="submit" variant="primary" disabled={isSubmitting}>
                        {msg("doSave")}
                    </Button>
                    {isAppInitiatedAction && (
                        <Button type="submit" name="cancel-aia" value="true" variant="outline">
                            {msg("doCancel")}
                        </Button>
                    )}
                </div>
            </form>
        </Template>
    );
}
