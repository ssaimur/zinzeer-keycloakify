import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "otp-form.ftl" });

const meta = {
    title: "login/otp-form.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const RegisterFlow: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "register",
                phoneNumber: "015****5678",
                resendCooldownSeconds: 30,
                changeNumberUrl: "#"
            }}
        />
    )
};

export const ResetPasswordFlow: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "reset-password",
                phoneNumber: "015****5678",
                resendCooldownSeconds: 30,
                realm: {
                    registrationAllowed: true
                },
                url: {
                    registrationUrl: "#"
                }
            }}
        />
    )
};

export const CanResend: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "register",
                phoneNumber: "015****5678",
                resendCooldownSeconds: 0,
                changeNumberUrl: "#"
            }}
        />
    )
};

export const WithoutPhoneNumber: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "register",
                phoneNumber: undefined,
                resendCooldownSeconds: 30,
                changeNumberUrl: "#"
            }}
        />
    )
};

export const WithGlobalError: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "register",
                phoneNumber: "015****5678",
                resendCooldownSeconds: 0,
                message: {
                    type: "error",
                    summary: "Invalid OTP"
                }
            }}
        />
    )
};

export const WithResendSuccessInfo: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "register",
                phoneNumber: "015****5678",
                resendCooldownSeconds: 30,
                message: {
                    type: "success",
                    summary: "A new OTP has been sent to your phone."
                }
            }}
        />
    )
};
