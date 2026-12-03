import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "info.ftl" });

const meta = {
    title: "login/info.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AccountCreated: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                messageHeader: "Success!",
                message: {
                    type: "success",
                    summary: "Your account has been created successfully!"
                },
                requiredActions: [],
                skipLink: false,
                pageRedirectUri: "#"
            }}
        />
    )
};

export const PasswordResetSuccess: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                messageHeader: "Success!",
                message: {
                    type: "success",
                    summary: "Your password has been reset successfully."
                },
                requiredActions: [],
                skipLink: false,
                pageRedirectUri: "#"
            }}
        />
    )
};
