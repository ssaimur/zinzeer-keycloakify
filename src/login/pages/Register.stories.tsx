import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "register.ftl" });

const meta = {
    title: "login/register.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => <KcPageStory />
};

export const WithVerifiedPhone: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                username: "01512345678",
                isPhoneVerified: true
            }}
        />
    )
};

export const WithValidationErrors: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                messagesPerField: {
                    existsError: (fieldName: string, ...otherFieldNames: string[]) => {
                        const fieldNames = [fieldName, ...otherFieldNames];
                        return (
                            fieldNames.includes("firstName") ||
                            fieldNames.includes("username") ||
                            fieldNames.includes("password") ||
                            fieldNames.includes("password-confirm")
                        );
                    },
                    get: (fieldName: string) => {
                        if (fieldName === "firstName") return "Please enter your full name.";
                        if (fieldName === "username") return "Please enter a valid mobile number.";
                        if (fieldName === "password") return "Password must be at least 8 characters.";
                        if (fieldName === "password-confirm") return "Passwords do not match.";
                        return "";
                    }
                }
            }}
        />
    )
};
