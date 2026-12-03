import type { DeepPartial } from "keycloakify/tools/DeepPartial";
import type { KcContext } from "./KcContext";
import KcPage from "./KcPage";
import { createGetKcContextMock } from "keycloakify/login/KcContext";
import type { KcContextExtension, KcContextExtensionPerPage } from "./KcContext";
import { themeNames, kcEnvDefaults } from "../kc.gen";

const kcContextExtension: KcContextExtension = {
    themeName: themeNames[0],
    properties: {
        ...kcEnvDefaults
    }
};
const kcContextExtensionPerPage: KcContextExtensionPerPage = {
    "login-reset-password.ftl": {
        url: {
            registrationUrl: "#"
        },
        realm: {
            registrationAllowed: true
        }
    },
    "phone-form.ftl": {
        flowType: "register",
        phoneNumber: "",
        url: {
            registrationUrl: "#"
        },
        realm: {
            registrationAllowed: true
        }
    },
    "otp-form.ftl": {
        flowType: "register",
        phoneNumber: "+880*****7390",
        resendCooldownSeconds: 30,
        changeNumberUrl: "#",
        url: {
            registrationUrl: "#"
        },
        realm: {
            registrationAllowed: true
        }
    },
    "register.ftl": {},
    "verify-account-otp.ftl": {
        phoneNumber: "+880*****7390",
        resendCooldownSeconds: 30,
        changeNumberUrl: "#"
    },
    "reset-password-otp.ftl": {
        phoneNumber: "+880*****7390",
        resendCooldownSeconds: 30,
        changeNumberUrl: "#",
        url: {
            registrationUrl: "#"
        },
        realm: {
            registrationAllowed: true
        }
    }
};

export const { getKcContextMock } = createGetKcContextMock({
    kcContextExtension,
    kcContextExtensionPerPage,
    overrides: {},
    overridesPerPage: {}
});

export function createKcPageStory<PageId extends KcContext["pageId"]>(params: {
    pageId: PageId;
}) {
    const { pageId } = params;

    function KcPageStory(props: {
        kcContext?: DeepPartial<Extract<KcContext, { pageId: PageId }>>;
    }) {
        const { kcContext: overrides } = props;

        const kcContextMock = getKcContextMock({
            pageId,
            overrides
        });

        return <KcPage kcContext={kcContextMock} />;
    }

    return { KcPageStory };
}
