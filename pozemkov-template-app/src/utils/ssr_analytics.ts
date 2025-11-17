import type { EventParam } from "$lib/models";
import UAParser from "ua-parser-js";

export const trackServerEvent = (
    eventName: string,
    locals: App.Locals,
    event: Request,
    eventParams: EventParam[] = [],
    experiments: { name: string; variant: string }[] = []
) => {
    const parser = new UAParser(locals.headers.get("user-agent") ?? "");
    const parserResults = parser.getResult();

    const referer = locals.headers.get("referer");
    const ip = locals.headers.get("x-forwarded-for");
    const url: URL = new URL(event?.url);

    // Format experiments for Mixpanel as an array of objects
    const mixpanelExperiments = experiments.map(exp => ({
        Name: exp.name,
        Variant: exp.variant
    }));

    // Format experiments for PostHog (as feature flags)
    const postHogExperiments = experiments.reduce((acc, exp) => {
        acc[`$feature/${exp.name}`] = exp.variant;
        return acc;
    }, {} as Record<string, string>);

    // Mixpanel Tracking
    locals.mixpanel.track(eventName ?? "No event name", {
        distinct_id: locals.session?.user?.id,
        "Search Params": url.searchParams.toString(),
        "Page HREF": url.href,
        "Page Search": url.search,
        "Current Domain": url.hostname,
        "Pathname": url.pathname,
        "URL Protocol": url.protocol,
        "User Agent Full": parserResults?.browser?.ua,
        $browser: parserResults?.browser?.name,
        $browser_version: parserResults?.browser?.version,
        $os_version: parserResults?.os?.version,
        $os: parserResults?.os?.name,
        $device: parserResults?.device?.type,
        "Device Vendor": parserResults?.device?.vendor,
        "Device Model": parserResults?.device?.model,
        "CPU Architecture": parserResults?.cpu?.architecture,
        "Engine Name": parserResults?.engine?.name,
        "Engine Version": parserResults?.engine?.version,
        "Referer": referer,
        $ip: ip,
        "Experiments": mixpanelExperiments,
        "Event Params": eventParams.reduce((acc, param) => {
            acc[param.name] = param.value;
            return acc;
        }, {}),
    });

    // PostHog Tracking
    locals.posthog.capture({
        distinctId: locals.session?.user?.id,
        event: eventName ?? "No event name",
        properties: {
            $current_url: url.href,
            ...postHogExperiments, // Experiment feature flags
            "Search Params": url.searchParams.toString(),
            "Page HREF": url.href,
            "Page Search": url.search,
            "Current Domain": url.hostname,
            "Pathname": url.pathname,
            "URL Protocol": url.protocol,
            "User Agent Full": parserResults?.browser?.ua,
            $browser: parserResults?.browser?.name,
            $browser_version: parserResults?.browser?.version,
            $os_version: parserResults?.os?.version,
            $os: parserResults?.os?.name,
            $device: parserResults?.device?.type,
            "Device Vendor": parserResults?.device?.vendor,
            "Device Model": parserResults?.device?.model,
            "CPU Architecture": parserResults?.cpu?.architecture,
            "Engine Name": parserResults?.engine?.name,
            "Engine Version": parserResults?.engine?.version,
            "Referer": referer,
            $ip: ip,
            "Event Params": eventParams.map((param) => ({
                name: param.name,
                value: param.value,
            })),
        },
    });
}


export const updateUserAnalyticsServer = (locals: App.Locals) => {
    const session = locals.session;
    const ip = locals.headers.get("x-forwarded-for");
    if (session) {
        locals.mixpanel.people.set(session?.user?.id, {
            $email: session?.user?.email,
            "Role": session?.user?.role,
            "Email": session?.user?.email,
            "Email Confirmed At": session?.user?.email_confirmed_at,
            "Phone": session?.user?.phone,
            "Confirmed At": session?.user?.confirmed_at,
            "Last Sign In At": session?.user?.last_sign_in_at,
            "Created At": session?.user?.created_at,
            "Updated At": session?.user?.updated_at,
            //$ip: ip,
        });
    }
}