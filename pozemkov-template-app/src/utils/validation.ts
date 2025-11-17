export function isUndefinedNullZeroOrEmpty(val: string | Date | number | undefined | null) {
    return val == undefined || val == null || val == "" || val == 0;
}

export function validate(text: string, regex: RegExp) {
    return regex.test(text);
}

export const emailRegex = RegExp("[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,64}");