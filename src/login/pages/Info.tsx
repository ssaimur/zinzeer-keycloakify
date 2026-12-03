import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { StatusCard } from "../components";

export default function Info(props: PageProps<Extract<KcContext, { pageId: "info.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { advancedMsgStr, msg, msgStr } = i18n;
    const { messageHeader, message, requiredActions, skipLink, pageRedirectUri, actionUri, client, url } = kcContext;

    const title = messageHeader ? advancedMsgStr(messageHeader) : msgStr("successTitle");

    let summaryHtml = message.summary?.trim() ?? "";
    if (requiredActions && requiredActions.length > 0) {
        summaryHtml += ` <b>${requiredActions.map(action => advancedMsgStr(`requiredAction.${action}`)).join(", ")}</b>`;
    }

    const actionHref = skipLink ? undefined : pageRedirectUri || actionUri || client?.baseUrl || url.loginUrl;
    const actionLabel = actionUri ? msg("proceedWithAction") : msg("loginNow");

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={false}
            headerNode={null}
        >
            <div id="kc-info-message">
                <StatusCard
                    title={title}
                    descriptionHtml={summaryHtml}
                    actionLabel={actionLabel}
                    actionHref={actionHref}
                />
            </div>
        </Template>
    );
}
