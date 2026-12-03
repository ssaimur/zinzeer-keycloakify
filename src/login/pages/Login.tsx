import { useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { useScript } from "keycloakify/login/pages/Login.useScript";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import {
    AuthFooterLink,
    Button,
    ButtonLink,
    Checkbox,
    PasswordInput,
    PhoneIcon,
    TextInput
} from "../components";

export default function Login(props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { social, realm, url, usernameHidden, login, auth, registrationDisabled, messagesPerField, enableWebAuthnConditionalUI, authenticators } =
        kcContext;

    const { msg, msgStr } = i18n;

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);

    const webAuthnButtonId = "authenticateWebAuthnButton";

    useScript({
        webAuthnButtonId,
        kcContext,
        i18n
    });

    const hasFieldError = messagesPerField.existsError("username", "password");
    const firstFieldError = hasFieldError ? messagesPerField.getFirstError("username", "password") : undefined;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!hasFieldError}
            headerNode={msg("loginAccountTitle")}
            displayInfo={realm.password && realm.registrationAllowed && !registrationDisabled}
            infoNode={
                <div id="kc-registration-container">
                    <div id="kc-registration">
                        <AuthFooterLink
                            prompt={msg("noAccount")}
                            linkText={msg("doRegister")}
                            href={url.registrationUrl}
                            tabIndex={8}
                        />
                    </div>
                </div>
            }
            socialProvidersNode={
                realm.password && social?.providers !== undefined && social.providers.length !== 0 ? (
                    <div id="kc-social-providers" className="mt-7 pt-6 border-t border-[#E6E9EF]">
                        <h2 className="text-xs font-medium text-[#6B7078] text-center mb-3.5">
                            {msg("identity-provider-login-label")}
                        </h2>
                        <ul className="space-y-2.5">
                            {social.providers.map(p => (
                                <li key={p.alias}>
                                    <ButtonLink id={`social-${p.alias}`} href={p.loginUrl} variant="outline" className="h-[44px] text-sm">
                                        <span dangerouslySetInnerHTML={{ __html: kcSanitize(p.displayName) }} />
                                    </ButtonLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null
            }
        >
            <div id="kc-form">
                <div id="kc-form-wrapper">
                    {realm.password && (
                        <form
                            id="kc-form-login"
                            onSubmit={() => {
                                setIsLoginButtonDisabled(true);
                                return true;
                            }}
                            action={url.loginAction}
                            method="post"
                        >
                            {!usernameHidden && (
                                <TextInput
                                    containerClassName="mb-5"
                                    tabIndex={2}
                                    id="username"
                                    name="username"
                                    label={msg("mobileNumberLabel")}
                                    leftIcon={<PhoneIcon />}
                                    defaultValue={login.username ?? ""}
                                    type="tel"
                                    inputMode="tel"
                                    autoFocus
                                    autoComplete={enableWebAuthnConditionalUI ? "username webauthn" : "username"}
                                    placeholder={msgStr("mobileNumberPlaceholder")}
                                    error={firstFieldError}
                                    errorId="input-error"
                                />
                            )}

                            <PasswordInput
                                tabIndex={3}
                                toggleTabIndex={4}
                                id="password"
                                name="password"
                                label={msg("passwordLabel")}
                                autoComplete="current-password"
                                placeholder={msgStr("passwordPlaceholder")}
                                showPasswordLabel={msgStr("showPassword")}
                                hidePasswordLabel={msgStr("hidePassword")}
                                error={usernameHidden ? firstFieldError : undefined}
                                errorId="input-error"
                            />

                            <div className="flex items-center justify-between mt-4 mb-7">
                                <div id="kc-form-options">
                                    {realm.rememberMe && !usernameHidden && (
                                        <Checkbox
                                            tabIndex={5}
                                            id="rememberMe"
                                            name="rememberMe"
                                            defaultChecked={Boolean(login.rememberMe)}
                                            label={msg("rememberMe")}
                                        />
                                    )}
                                </div>
                                {realm.resetPasswordAllowed && (
                                    <a
                                        tabIndex={6}
                                        href={url.loginResetCredentialsUrl}
                                        className="text-[13px] font-semibold text-[#221E1F] hover:underline"
                                    >
                                        {msg("doForgotPassword")}
                                    </a>
                                )}
                            </div>

                            <div id="kc-form-buttons">
                                <input type="hidden" id="id-hidden-input" name="credentialId" value={auth.selectedCredential} />
                                <Button
                                    tabIndex={7}
                                    disabled={isLoginButtonDisabled}
                                    name="login"
                                    id="kc-login"
                                    type="submit"
                                    variant="primary"
                                >
                                    {msg("doLogIn")}
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {enableWebAuthnConditionalUI && (
                <div className="mt-4">
                    <form id="webauth" action={url.loginAction} method="post">
                        <input type="hidden" id="clientDataJSON" name="clientDataJSON" />
                        <input type="hidden" id="authenticatorData" name="authenticatorData" />
                        <input type="hidden" id="signature" name="signature" />
                        <input type="hidden" id="credentialId" name="credentialId" />
                        <input type="hidden" id="userHandle" name="userHandle" />
                        <input type="hidden" id="error" name="error" />
                    </form>

                    {authenticators !== undefined && authenticators.authenticators.length !== 0 && (
                        <form id="authn_select">
                            {authenticators.authenticators.map((authenticator, i) => (
                                <input key={i} type="hidden" name="authn_use_chk" readOnly value={authenticator.credentialId} />
                            ))}
                        </form>
                    )}

                    <Button id={webAuthnButtonId} type="button" variant="outline" className="h-[46px] text-sm">
                        {msgStr("passkey-doAuthenticate")}
                    </Button>
                </div>
            )}
        </Template>
    );
}
