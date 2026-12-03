import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "phone-form.ftl" });

const meta = {
    title: "login/phone-form.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const RegisterFlow: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "register",
                phoneNumber: ""
            }}
        />
    )
};

export const ResetPasswordFlow: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "reset-password",
                phoneNumber: "",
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

export const WithFieldError: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "register",
                phoneNumber: "015123",
                messagesPerField: {
                    existsError: (fieldName: string) => fieldName === "phone_number",
                    getFirstError: (fieldName: string) =>
                        fieldName === "phone_number"
                            ? "Please enter a valid 11-digit Bangladeshi mobile number."
                            : ""
                }
            }}
        />
    )
};

export const WithGlobalError: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                flowType: "reset-password",
                phoneNumber: "01512345678",
                message: {
                    type: "error",
                    summary: "No account found with this mobile number."
                }
            }}
        />
    )
};
