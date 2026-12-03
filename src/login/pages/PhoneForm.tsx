import { useState, type FormEvent } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { AuthFooterLink, Button, PhoneIcon, TextInput } from "../components";

const BD_PHONE_REGEX = /^01[0-9]{9}$/;

export default function PhoneForm(props: PageProps<Extract<KcContext, { pageId: "phone-form.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, realm, messagesPerField, flowType, phoneNumber } = kcContext;
    const { msg, msgStr } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [clientError, setClientError] = useState<string | undefined>(undefined);

    const isResetPassword = flowType === "reset-password";
    const hasPhoneError = messagesPerField.existsError("phone_number");
    const serverPhoneError = hasPhoneError ? messagesPerField.getFirstError("phone_number") : undefined;
    const registrationAllowed = realm?.registrationAllowed !== false && Boolean(url.registrationUrl);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        const input = event.currentTarget.elements.namedItem("phone_number") as HTMLInputElement | null;
        const trimmed = (input?.value ?? "").trim();

        if (!BD_PHONE_REGEX.test(trimmed)) {
            event.preventDefault();
            setClientError(msgStr("phoneInvalidFormat"));
            return;
        }

        if (input && input.value !== trimmed) {
            input.value = trimmed;
        }

        setClientError(undefined);
        setIsSubmitting(true);
    };

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasPhoneError}
            headerNode={isResetPassword ? msg("emailForgotTitle") : msg("phoneVerificationTitle")}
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
                        prompt={msg("alreadyHaveAccount")}
                        linkText={msg("loginHere")}
                        href={url.loginUrl}
                    />
                )
            }
        >
            <form id="kc-phone-form" action={url.loginAction} method="post" noValidate onSubmit={handleSubmit}>
                <TextInput
                    containerClassName="mb-7"
                    id="phone_number"
                    name="phone_number"
                    type="tel"
                    inputMode="numeric"
                    minLength={11}
                    maxLength={11}
                    label={msg("mobileNumberTitleLabel")}
                    leftIcon={<PhoneIcon />}
                    placeholder="01512345678"
                    defaultValue={phoneNumber ?? ""}
                    autoComplete="tel-national"
                    autoFocus
                    onChange={() => {
                        if (clientError !== undefined) {
                            setClientError(undefined);
                        }
                    }}
                    error={clientError ?? serverPhoneError}
                    errorId="input-error-phone-number"
                />

                <div id="kc-form-buttons">
                    <Button type="submit" variant="primary" disabled={isSubmitting}>
                        {isResetPassword ? msg("doNext") : msg("sendVerificationCode")}
                    </Button>
                </div>
            </form>
        </Template>
    );
}
