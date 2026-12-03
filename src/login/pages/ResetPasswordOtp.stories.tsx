import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "reset-password-otp.ftl" });

const meta = {
    title: "login/reset-password-otp.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithCountdown: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                phoneNumber: "+880*****7390",
                resendCooldownSeconds: 15
            }}
        />
    )
};

export const CanResend: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                phoneNumber: "+880*****7390",
                resendCooldownSeconds: 0
            }}
        />
    )
};

export const WithInvalidOtp: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                phoneNumber: "+880*****7390",
                resendCooldownSeconds: 0,
                messagesPerField: {
                    existsError: (fieldName: string, ...otherFieldNames: string[]) => {
                        const fieldNames = [fieldName, ...otherFieldNames];
                        return fieldNames.includes("otp") || fieldNames.includes("totp");
                    },
                    get: (fieldName: string) => {
                        if (fieldName === "otp" || fieldName === "totp") {
                            return "Invalid or expired OTP code.";
                        }
                        return "";
                    }
                }
            }}
        />
    )
};
