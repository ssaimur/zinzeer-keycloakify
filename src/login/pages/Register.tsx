import { useLayoutEffect, useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import {
    AtSignIcon,
    AuthFooterLink,
    Button,
    Checkbox,
    DateInput,
    DropletIcon,
    HeartPulseIcon,
    PasswordInput,
    PhoneIcon,
    RadioGroup,
    SelectInput,
    TextInput,
    UserIcon
} from "../components";

const BLOOD_GROUP_OPTIONS = [
    { value: "A+", label: "A+" },
    { value: "A-", label: "A-" },
    { value: "B+", label: "B+" },
    { value: "B-", label: "B-" },
    { value: "AB+", label: "AB+" },
    { value: "AB-", label: "AB-" },
    { value: "O+", label: "O+" },
    { value: "O-", label: "O-" }
] as const;

export default function Register(props: PageProps<Extract<KcContext, { pageId: "register.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const {
        messageHeader,
        url,
        profile,
        messagesPerField,
        passwordRequired,
        recaptchaRequired,
        recaptchaVisible,
        recaptchaSiteKey,
        recaptchaAction,
        termsAcceptanceRequired
    } = kcContext;

    const { msg, msgStr, advancedMsg } = i18n;

    const [areTermsAccepted, setAreTermsAccepted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useLayoutEffect(() => {
        (window as unknown as Record<string, unknown>)["onSubmitRecaptcha"] = () => {
            (document.getElementById("kc-register-form") as HTMLFormElement | null)?.requestSubmit();
        };

        return () => {
            delete (window as unknown as Record<string, unknown>)["onSubmitRecaptcha"];
        };
    }, []);

    const attrs = profile.attributesByName;
    const initialUsername = attrs?.username?.value ?? kcContext.username ?? "";
    const isUsernameReadOnly = Boolean(attrs?.username?.readOnly || kcContext.isPhoneVerified || kcContext.username);
    const fieldError = (name: string) => (messagesPerField.existsError(name) ? messagesPerField.get(name) : undefined);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            headerNode={messageHeader !== undefined ? advancedMsg(messageHeader) : msg("registerTitle")}
            displayMessage={
                messagesPerField.exists("global") ||
                (kcContext.message !== undefined &&
                    !messagesPerField.existsError(
                        "firstName",
                        "lastName",
                        "username",
                        "email",
                        "gender",
                        "bloodGroup",
                        "lastBloodDonation",
                        "password",
                        "password-confirm",
                        "termsAccepted"
                    ))
            }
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
                id="kc-register-form"
                action={url.registrationAction}
                method="post"
                onSubmit={() => {
                    setIsSubmitting(true);
                    return true;
                }}
                className="space-y-4"
            >
                <TextInput
                    id="firstName"
                    name="firstName"
                    label={msg("fullNameLabel")}
                    leftIcon={<UserIcon />}
                    placeholder={msgStr("fullNamePlaceholder")}
                    defaultValue={attrs?.firstName?.value ?? ""}
                    autoComplete="name"
                    autoFocus
                    error={fieldError("firstName")}
                />

                <TextInput
                    id="username"
                    name="username"
                    type="tel"
                    inputMode="tel"
                    label={msg("mobileNumberTitleLabel")}
                    leftIcon={<PhoneIcon />}
                    placeholder={msgStr("mobileNumberPlaceholder")}
                    defaultValue={initialUsername}
                    readOnly={isUsernameReadOnly}
                    autoComplete="username"
                    error={fieldError("username")}
                />

                <TextInput
                    id="email"
                    name="email"
                    type="email"
                    label={msg("emailOptionalLabel")}
                    leftIcon={<AtSignIcon />}
                    placeholder={msgStr("emailPlaceholder")}
                    defaultValue={attrs?.email?.value ?? ""}
                    autoComplete="email"
                    error={fieldError("email")}
                />

                <RadioGroup
                    id="gender"
                    name="gender"
                    label={msg("genderLabel")}
                    defaultValue={attrs?.gender?.value ?? "male"}
                    options={[
                        { value: "male", label: msg("genderMale") },
                        { value: "female", label: msg("genderFemale") }
                    ]}
                    error={fieldError("gender")}
                />

                <SelectInput
                    id="bloodGroup"
                    name="bloodGroup"
                    label={msg("bloodGroupOptionalLabel")}
                    leftIcon={<HeartPulseIcon />}
                    placeholder={msgStr("bloodGroupPlaceholder")}
                    defaultValue={attrs?.bloodGroup?.value ?? ""}
                    options={BLOOD_GROUP_OPTIONS}
                    error={fieldError("bloodGroup")}
                />

                <DateInput
                    id="lastBloodDonation"
                    name="lastBloodDonation"
                    label={msg("lastBloodDonationOptionalLabel")}
                    leftIcon={<DropletIcon />}
                    placeholder={msgStr("datePlaceholder")}
                    defaultValue={attrs?.lastBloodDonation?.value ?? ""}
                    error={fieldError("lastBloodDonation")}
                />

                {passwordRequired && (
                    <>
                        <PasswordInput
                            id="password"
                            name="password"
                            label={msg("registerPasswordLabel")}
                            placeholder={msgStr("newPasswordPlaceholder")}
                            autoComplete="new-password"
                            showPasswordLabel={msgStr("showPassword")}
                            hidePasswordLabel={msgStr("hidePassword")}
                            error={fieldError("password")}
                        />

                        <PasswordInput
                            id="password-confirm"
                            name="password-confirm"
                            label={msg("confirmPasswordLabel")}
                            placeholder={msgStr("confirmPasswordPlaceholder")}
                            autoComplete="new-password"
                            showPasswordLabel={msgStr("showPassword")}
                            hidePasswordLabel={msgStr("hidePassword")}
                            error={fieldError("password-confirm")}
                        />
                    </>
                )}

                {termsAcceptanceRequired && (
                    <div className="pt-1 space-y-2">
                        <div className="rounded-2xl border border-[#E2E6EC] bg-[#F8FAFC] p-3 text-xs text-[#6B7078]">
                            <p className="font-medium text-[#221E1F] mb-1">{msg("termsTitle")}</p>
                            <div id="kc-registration-terms-text">{msg("termsText")}</div>
                        </div>
                        <Checkbox
                            id="termsAccepted"
                            name="termsAccepted"
                            checked={areTermsAccepted}
                            onChange={e => setAreTermsAccepted(e.target.checked)}
                            label={msg("acceptTerms")}
                        />
                        {messagesPerField.existsError("termsAccepted") && (
                            <span
                                id="input-error-terms-accepted"
                                aria-live="polite"
                                className="block pl-4 text-xs text-red-600"
                                dangerouslySetInnerHTML={{
                                    __html: kcSanitize(messagesPerField.get("termsAccepted"))
                                }}
                            />
                        )}
                    </div>
                )}

                {recaptchaRequired && (recaptchaVisible || recaptchaAction === undefined) && (
                    <div className="flex justify-center pt-1">
                        <div className="g-recaptcha" data-size="compact" data-sitekey={recaptchaSiteKey} data-action={recaptchaAction} />
                    </div>
                )}

                <div id="kc-form-buttons" className="pt-2">
                    {recaptchaRequired && !recaptchaVisible && recaptchaAction !== undefined ? (
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={isSubmitting || (termsAcceptanceRequired && !areTermsAccepted)}
                            className="g-recaptcha"
                            data-sitekey={recaptchaSiteKey}
                            data-callback="onSubmitRecaptcha"
                            data-action={recaptchaAction}
                        >
                            {msg("doRegisterButton")}
                        </Button>
                    ) : (
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={isSubmitting || (termsAcceptanceRequired && !areTermsAccepted)}
                        >
                            {msg("doRegisterButton")}
                        </Button>
                    )}
                </div>
            </form>
        </Template>
    );
}
