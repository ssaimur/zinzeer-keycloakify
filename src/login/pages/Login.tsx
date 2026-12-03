import { useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { useScript } from "keycloakify/login/pages/Login.useScript";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default function Login(props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { social, realm, url, usernameHidden, login, auth, registrationDisabled, messagesPerField, enableWebAuthnConditionalUI, authenticators } =
        kcContext;

    const { msg, msgStr } = i18n;

    const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(false);
    const [isPasswordRevealed, setIsPasswordRevealed] = useState(false);
    const [rememberMe, setRememberMe] = useState(Boolean(login.rememberMe));

    const webAuthnButtonId = "authenticateWebAuthnButton";

    useScript({
        webAuthnButtonId,
        kcContext,
        i18n
    });

    const hasFieldError = messagesPerField.existsError("username", "password");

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
                    <div id="kc-registration" className="flex flex-col items-center">
                        <p className="text-[14px] text-[#6B7078] m-0">{msg("noAccount")}</p>
                        <a
                            tabIndex={8}
                            href={url.registrationUrl}
                            className="mt-1.5 inline-block text-[15px] font-semibold text-[#221E1F] hover:underline"
                        >
                            {msg("doRegister")}
                        </a>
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
                                    <a
                                        id={`social-${p.alias}`}
                                        href={p.loginUrl}
                                        className="w-full h-[44px] rounded-full border border-[#D4D8DF] bg-white hover:bg-[#F7F9FB] text-[#221E1F] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <span dangerouslySetInnerHTML={{ __html: kcSanitize(p.displayName) }} />
                                    </a>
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
                                <div className="mb-5">
                                    <label htmlFor="username" className="block text-[14px] font-medium text-[#221E1F] mb-2">
                                        {msg("mobileNumberLabel")}
                                    </label>
                                    <div
                                        className={`h-[48px] rounded-full border px-4 flex items-center gap-3 bg-white transition-colors ${
                                            hasFieldError
                                                ? "border-red-600 focus-within:border-red-600 focus-within:ring-1 focus-within:ring-red-600"
                                                : "border-[#B8BCC2] focus-within:border-[#221E1F] focus-within:ring-1 focus-within:ring-[#221E1F]"
                                        }`}
                                    >
                                        <svg
                                            width="18"
                                            height="18"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                            className="w-[18px] h-[18px] text-[#9CA3AF] shrink-0"
                                        >
                                            <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
                                            <circle cx="12" cy="18" r="0.7" fill="currentColor" stroke="none" />
                                        </svg>
                                        <input
                                            tabIndex={2}
                                            id="username"
                                            name="username"
                                            defaultValue={login.username ?? ""}
                                            type="tel"
                                            inputMode="tel"
                                            autoFocus
                                            autoComplete={enableWebAuthnConditionalUI ? "username webauthn" : "username"}
                                            placeholder={msgStr("mobileNumberPlaceholder")}
                                            aria-invalid={hasFieldError}
                                            className="w-full bg-transparent text-[14px] text-[#221E1F] placeholder:text-[#9CA3AF] outline-none"
                                        />
                                    </div>
                                    {hasFieldError && (
                                        <span
                                            id="input-error"
                                            aria-live="polite"
                                            className="mt-1.5 block pl-4 text-xs text-red-600"
                                            dangerouslySetInnerHTML={{
                                                __html: kcSanitize(messagesPerField.getFirstError("username", "password"))
                                            }}
                                        />
                                    )}
                                </div>
                            )}

                            <div>
                                <label htmlFor="password" className="block text-[14px] font-medium text-[#221E1F] mb-2">
                                    {msg("passwordLabel")}
                                </label>
                                <div
                                    className={`h-[48px] rounded-full border px-4 flex items-center gap-3 bg-white transition-colors ${
                                        hasFieldError
                                            ? "border-red-600 focus-within:border-red-600 focus-within:ring-1 focus-within:ring-red-600"
                                            : "border-[#B8BCC2] focus-within:border-[#221E1F] focus-within:ring-1 focus-within:ring-[#221E1F]"
                                    }`}
                                >
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                        className="w-[18px] h-[18px] text-[#9CA3AF] shrink-0"
                                    >
                                        <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
                                        <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
                                        <circle cx="12" cy="15.5" r="1" fill="currentColor" stroke="none" />
                                    </svg>
                                    <input
                                        tabIndex={3}
                                        id="password"
                                        name="password"
                                        type={isPasswordRevealed ? "text" : "password"}
                                        autoComplete="current-password"
                                        placeholder={msgStr("passwordPlaceholder")}
                                        aria-invalid={hasFieldError}
                                        className="w-full bg-transparent text-[14px] text-[#221E1F] placeholder:text-[#9CA3AF] outline-none"
                                    />
                                    <button
                                        type="button"
                                        tabIndex={4}
                                        aria-label={msgStr(isPasswordRevealed ? "hidePassword" : "showPassword")}
                                        aria-controls="password"
                                        onClick={() => setIsPasswordRevealed(prev => !prev)}
                                        className="shrink-0 p-1 -mr-1 text-[#9CA3AF] hover:text-[#221E1F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#221E1F] rounded-full"
                                    >
                                        {isPasswordRevealed ? (
                                            <svg
                                                width="18"
                                                height="18"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                            >
                                                <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" />
                                                <circle cx="12" cy="12" r="2.75" />
                                            </svg>
                                        ) : (
                                            <svg
                                                width="18"
                                                height="18"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                            >
                                                <path d="M10.7 5.6A11.4 11.4 0 0 1 12 5.5c6.2 0 10 6.5 10 6.5a18.2 18.2 0 0 1-3.4 4.2" />
                                                <path d="M6.6 7.5A17.7 17.7 0 0 0 2 12s3.8 6.5 10 6.5a10.7 10.7 0 0 0 4.3-.9" />
                                                <path d="M14.1 14.1a2.75 2.75 0 0 1-4.2-4.2" />
                                                <path d="m3 3 18 18" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                {usernameHidden && hasFieldError && (
                                    <span
                                        id="input-error"
                                        aria-live="polite"
                                        className="mt-1.5 block pl-4 text-xs text-red-600"
                                        dangerouslySetInnerHTML={{
                                            __html: kcSanitize(messagesPerField.getFirstError("username", "password"))
                                        }}
                                    />
                                )}
                            </div>

                            <div className="flex items-center justify-between mt-4 mb-7">
                                <div id="kc-form-options">
                                    {realm.rememberMe && !usernameHidden && (
                                        <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                                            <input
                                                tabIndex={5}
                                                id="rememberMe"
                                                name="rememberMe"
                                                type="checkbox"
                                                checked={rememberMe}
                                                onChange={e => setRememberMe(e.target.checked)}
                                                className="peer sr-only"
                                            />
                                            <span
                                                aria-hidden="true"
                                                className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#221E1F] peer-focus-visible:ring-offset-2 ${
                                                    rememberMe
                                                        ? "bg-[#575556] border-[#575556] text-white"
                                                        : "bg-white border-[#9CA3AF] text-transparent"
                                                }`}
                                            >
                                                <svg
                                                    width="11"
                                                    height="11"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="3"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M20 6 9 17l-5-5" />
                                                </svg>
                                            </span>
                                            <span className="text-[13px] text-[#7A7E85]">{msg("rememberMe")}</span>
                                        </label>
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
                                <button
                                    tabIndex={7}
                                    disabled={isLoginButtonDisabled}
                                    name="login"
                                    id="kc-login"
                                    type="submit"
                                    className="w-full h-[48px] rounded-full bg-[#221E1F] hover:bg-[#332E30] active:bg-[#171415] text-white text-[15px] font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                                >
                                    {msg("doLogIn")}
                                </button>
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

                    <button
                        id={webAuthnButtonId}
                        type="button"
                        className="w-full h-[46px] rounded-full border border-[#B8BCC2] bg-white hover:bg-[#F7F9FB] text-[#221E1F] text-sm font-medium transition-colors cursor-pointer"
                    >
                        {msgStr("passkey-doAuthenticate")}
                    </button>
                </div>
            )}
        </Template>
    );
}
