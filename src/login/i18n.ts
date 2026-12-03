/* eslint-disable @typescript-eslint/no-unused-vars */
import { i18nBuilder } from "keycloakify/login";
import type { ThemeName } from "../kc.gen";

/** @see: https://docs.keycloakify.dev/features/i18n */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            // Login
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
            hidePassword: "Hide password",

            // Register
            registerTitle: "Create an account",
            fullNameLabel: "Full Name",
            fullNamePlaceholder: "Enter your full name",
            mobileNumberTitleLabel: "Mobile Number",
            emailOptionalLabel: "Email (Optional)",
            emailPlaceholder: "Enter your email address",
            genderLabel: "Gender",
            genderMale: "Male",
            genderFemale: "Female",
            bloodGroupOptionalLabel: "Blood Group (Optional)",
            bloodGroupPlaceholder: "Select your blood group",
            lastBloodDonationOptionalLabel: "Last Blood Donation (Optional)",
            datePlaceholder: "Pick a date",
            registerPasswordLabel: "Password",
            newPasswordPlaceholder: "Enter new password",
            confirmPasswordLabel: "Confirm Password",
            confirmPasswordPlaceholder: "Re-enter Password",
            doRegisterButton: "Register",
            alreadyHaveAccount: "Already have an account?",
            loginHere: "Login Here",

            // OTP Verification
            verifyAccountTitle: "Verify your account",
            phoneVerificationTitle: "Verify your mobile number",
            sendVerificationCode: "Send Verification Code",
            phoneInvalidFormat: "Please enter a valid 11-digit mobile number starting with 01.",
            enterOtpLabel: "Enter OTP",
            enterCodeSentTo: "Enter the code sent to",
            enterCodeSentFallback: "Enter the 6-digit code sent to your mobile number",
            resendCodeIn: "Resend code in",
            resendCode: "Resend code",
            doVerify: "Verify",
            wrongNumberPrompt: "Wrong number?",
            changeYourNumber: "Change your number",

            // Reset Password & Set New Password
            emailForgotTitle: "Reset password",
            doNext: "Next",
            doResetPassword: "Reset Password",
            updatePasswordTitle: "Set new password",
            doSave: "Save",

            // Success / Info
            successTitle: "Success!",
            accountCreatedSuccess: "Your account has been created successfully!",
            passwordResetSuccess: "Your password has been reset successfully.",
            loginNow: "Login now"
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
