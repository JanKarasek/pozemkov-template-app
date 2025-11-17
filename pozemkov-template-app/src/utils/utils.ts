import type { ToastSettings } from "@skeletonlabs/skeleton";

export function errorToastSettings(message: string, background: string = "variant-filled-error", timeout: number = 5000): ToastSettings {
    return {
        message: message ?? "Něco se pokazilo",
        background: background,
        timeout: timeout
    };
}

export function successToastSettings(message: string, background: string = "variant-filled-success", timeout: number = 5000, hideDismiss: boolean = false, autohide: boolean = true): ToastSettings {
    return {
        message: message ?? "Data načtena",
        background: background,
        timeout: timeout,
        hideDismiss: hideDismiss,
        autohide: autohide
    };
}