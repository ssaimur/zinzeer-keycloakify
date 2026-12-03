import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "login.ftl" });

const meta = {
    title: "login/login.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                client: {
                    baseUrl: "https://zinzeer.example"
                },
                realm: {
                    rememberMe: true,
                    resetPasswordAllowed: true,
                    registrationAllowed: true
                },
                login: {
                    rememberMe: "on"
                }
            }}
        />
    )
};

export const WithRememberMeUnchecked: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                client: {
                    baseUrl: "https://zinzeer.example"
                },
                realm: {
                    rememberMe: true,
                    resetPasswordAllowed: true,
                    registrationAllowed: true
                },
                login: {
                    rememberMe: undefined
                }
            }}
        />
    )
};

export const WithInvalidCredentials: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                client: {
                    baseUrl: "https://zinzeer.example"
                },
                login: {
                    username: "+1 555 0199"
                },
                messagesPerField: {
                    existsError: (fieldName: string, ...otherFieldNames: string[]) => {
                        const fieldNames = [fieldName, ...otherFieldNames];
                        return fieldNames.includes("username") || fieldNames.includes("password");
                    },
                    get: (fieldName: string) => {
                        if (fieldName === "username" || fieldName === "password") {
                            return "Invalid mobile number or password.";
                        }
                        return "";
                    }
                }
            }}
        />
    )
};

export const WithoutBackArrow: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                client: {
                    baseUrl: undefined
                }
            }}
        />
    )
};

export const WithoutRegistration: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                client: {
                    baseUrl: "https://zinzeer.example"
                },
                realm: {
                    registrationAllowed: false
                }
            }}
        />
    )
};

export const WithSocialProviders: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                client: {
                    baseUrl: "https://zinzeer.example"
                },
                social: {
                    displayInfo: true,
                    providers: [
                        {
                            loginUrl: "google",
                            alias: "google",
                            providerId: "google",
                            displayName: "Google",
                            iconClasses: "fa fa-google"
                        },
                        {
                            loginUrl: "apple",
                            alias: "apple",
                            providerId: "apple",
                            displayName: "Apple",
                            iconClasses: "fa fa-apple"
                        }
                    ]
                }
            }}
        />
    )
};
