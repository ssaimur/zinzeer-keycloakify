/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { ExtendKcContext } from "keycloakify/login";
import type { KcEnvName, ThemeName } from "../kc.gen";

export type KcContextExtension = {
    themeName: ThemeName;
    properties: Record<KcEnvName, string> & {};
    client?: {
        baseUrl?: string;
    };
    // NOTE: Here you can declare more properties to extend the KcContext
    // See: https://docs.keycloakify.dev/faq-and-help/some-values-you-need-are-missing-from-in-kccontext
};

export type KcContextExtensionPerPage = {
    "login-reset-password.ftl": {
        url?: {
            registrationUrl?: string;
        };
        realm?: {
            registrationAllowed?: boolean;
        };
    };
    "phone-form.ftl": {
        flowType?: "register" | "reset-password";
        phoneNumber?: string;
        url?: {
            registrationUrl?: string;
        };
        realm?: {
            registrationAllowed?: boolean;
        };
    };
    "otp-form.ftl": {
        flowType?: "register" | "reset-password";
        phoneNumber?: string;
        resendCooldownSeconds?: number;
        changeNumberUrl?: string;
        url?: {
            registrationUrl?: string;
        };
        realm?: {
            registrationAllowed?: boolean;
        };
    };
    "register.ftl": {
        username?: string;
        isPhoneVerified?: boolean;
    };
    "verify-account-otp.ftl": {
        phoneNumber?: string;
        resendCooldownSeconds?: number;
        changeNumberUrl?: string;
    };
    "reset-password-otp.ftl": {
        phoneNumber?: string;
        resendCooldownSeconds?: number;
        changeNumberUrl?: string;
        url?: {
            registrationUrl?: string;
        };
        realm?: {
            registrationAllowed?: boolean;
        };
    };
};

export type KcContext = ExtendKcContext<KcContextExtension, KcContextExtensionPerPage>;
