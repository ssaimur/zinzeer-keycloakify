/* eslint-disable @typescript-eslint/no-unused-vars */
import { i18nBuilder } from "keycloakify/login";
import type { ThemeName } from "../kc.gen";

/** @see: https://docs.keycloakify.dev/features/i18n */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            loginAccountTitle: "Login",
            doLogIn: "Login",
            mobileNumberLabel: "Mobile number",
            mobileNumberPlaceholder: "Enter your mobile number",
            passwordLabel: "Enter password",
            passwordPlaceholder: "Password",
            rememberMe: "Remember Me",
            doForgotPassword: "Reset Password?",
            noAccount: "You don't have any account yet?",
            doRegister: "Create an Account",
            backToApplication: "Back",
            showPassword: "Show password",
            hidePassword: "Hide password"
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
