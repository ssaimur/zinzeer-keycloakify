import { useEffect, useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { ZinzeerLogo } from "./components/ZinzeerLogo";

const ALERT_STYLES = {
    error: "border-red-200 bg-red-50 text-red-700",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
    success: "border-emerald-200 bg-emerald-50 text-emerald-700",
    info: "border-slate-200 bg-slate-50 text-slate-700"
} as const;

export default function Template(props: TemplateProps<KcContext, I18n>) {
    const {
        displayInfo = false,
        displayMessage = true,
        displayRequiredFields = false,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        kcContext,
        i18n,
        doUseDefaultCss,
        children
    } = props;

    const { msg, msgStr, currentLanguage, enabledLanguages } = i18n;
    const { realm, auth, url, message, isAppInitiatedAction, client } = kcContext;

    const [isLocaleMenuOpen, setIsLocaleMenuOpen] = useState(false);

    useEffect(() => {
        document.title = documentTitle ?? msgStr("loginTitle", realm.displayName || realm.name);
    }, [documentTitle, msgStr, realm.displayName, realm.name]);

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    if (!isReadyToRender) {
        return null;
    }

    const backUrl = client?.baseUrl;

    return (
        <div className="min-h-screen w-full bg-[#EDF1F5] text-[#221E1F] flex flex-col items-center px-5 py-6 sm:py-10">
            {/* Top Navigation Row */}
            <div className="w-full max-w-[400px] flex items-center justify-between min-h-[32px]">
                <div>
                    {backUrl && (
                        <a
                            href={backUrl}
                            aria-label={msgStr("backToApplication")}
                            className="inline-flex items-center justify-center w-9 h-9 -ml-2 rounded-full text-[#221E1F] hover:bg-black/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#221E1F]"
                        >
                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M19 12H5" />
                                <path d="M12 19l-7-7 7-7" />
                            </svg>
                        </a>
                    )}
                </div>

                {enabledLanguages.length > 1 && (
                    <div className="relative" id="kc-locale">
                        <button
                            type="button"
                            id="kc-current-locale-link"
                            aria-label={msgStr("languages")}
                            aria-haspopup="true"
                            aria-expanded={isLocaleMenuOpen}
                            aria-controls="language-switch1"
                            onClick={() => setIsLocaleMenuOpen(prev => !prev)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 hover:bg-white border border-[#D4D8DF] text-xs font-medium text-[#221E1F] transition-colors cursor-pointer"
                        >
                            <span>{currentLanguage.label}</span>
                            <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </button>
                        {isLocaleMenuOpen && (
                            <ul
                                role="menu"
                                aria-labelledby="kc-current-locale-link"
                                id="language-switch1"
                                className="absolute right-0 mt-1.5 min-w-[140px] rounded-2xl bg-white border border-[#E2E6EC] shadow-lg py-1.5 z-20"
                            >
                                {enabledLanguages.map(({ languageTag, label, href }, i) => (
                                    <li key={languageTag} role="none">
                                        <a
                                            role="menuitem"
                                            id={`language-${i + 1}`}
                                            href={href}
                                            className={`block px-3.5 py-1.5 text-xs transition-colors ${
                                                languageTag === currentLanguage.languageTag
                                                    ? "font-semibold text-[#221E1F] bg-[#EDF1F5]"
                                                    : "text-[#6B7078] hover:bg-[#F5F7FA] hover:text-[#221E1F]"
                                            }`}
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </div>

            {/* Centered Brand Logo */}
            <header className="mt-4 mb-10 sm:mt-6 sm:mb-12 flex justify-center">
                <ZinzeerLogo />
            </header>

            {/* Main Card */}
            <main className="w-full max-w-[400px] bg-white rounded-[24px] px-6 py-8 sm:px-8 sm:py-9 shadow-[0_2px_16px_rgba(15,23,42,0.04)]">
                <div className="mb-7">
                    {!(auth !== undefined && auth.showUsername && !auth.showResetCredentials) ? (
                        <h1 id="kc-page-title" className="text-[22px] font-semibold text-[#221E1F] text-center tracking-[-0.01em]">
                            {headerNode}
                        </h1>
                    ) : (
                        <div id="kc-username" className="flex items-center justify-center gap-2 text-sm text-[#6B7078]">
                            <span id="kc-attempted-username" className="font-medium text-[#221E1F]">
                                {auth.attemptedUsername}
                            </span>
                            <a
                                id="reset-login"
                                href={url.loginRestartFlowUrl}
                                aria-label={msgStr("restartLoginTooltip")}
                                title={msgStr("restartLoginTooltip")}
                                className="text-[#6B7078] hover:text-[#221E1F] underline text-xs"
                            >
                                {msg("restartLoginTooltip")}
                            </a>
                        </div>
                    )}
                    {displayRequiredFields && (
                        <p className="mt-2 text-center text-xs text-[#6B7078]">
                            <span className="text-red-600">*</span> {msg("requiredFields")}
                        </p>
                    )}
                </div>

                {/* Global Alert Banner */}
                {displayMessage && message !== undefined && (message.type !== "warning" || !isAppInitiatedAction) && (
                    <div
                        role="alert"
                        className={`mb-5 rounded-2xl border px-4 py-3 text-[13px] leading-snug ${ALERT_STYLES[message.type]}`}
                    >
                        <span
                            dangerouslySetInnerHTML={{
                                __html: kcSanitize(message.summary)
                            }}
                        />
                    </div>
                )}

                {children}

                {auth !== undefined && auth.showTryAnotherWayLink && (
                    <form id="kc-select-try-another-way-form" action={url.loginAction} method="post" className="mt-4 text-center">
                        <input type="hidden" name="tryAnotherWay" value="on" />
                        <a
                            href="#"
                            id="try-another-way"
                            className="text-xs font-medium text-[#6B7078] hover:text-[#221E1F] hover:underline"
                            onClick={event => {
                                document.forms["kc-select-try-another-way-form" as never].requestSubmit();
                                event.preventDefault();
                                return false;
                            }}
                        >
                            {msg("doTryAnotherWay")}
                        </a>
                    </form>
                )}

                {socialProvidersNode}
            </main>

            {/* Below-card Footer Info */}
            {displayInfo && infoNode && (
                <footer id="kc-info" className="mt-10 sm:mt-12 text-center w-full max-w-[400px]">
                    <div id="kc-info-wrapper">{infoNode}</div>
                </footer>
            )}
        </div>
    );
}
