export class EventParam {
    name: string | undefined;
    value: string | number | boolean | undefined | null;

    constructor(name?: string, value?: string | number | boolean | null) {
        this.name = name;
        this.value = value;
    }
}