import { writable, derived } from 'svelte/store';

export const userAuth = writable(null);
export const parcelTabSet = writable(0);
export const popupTabSet = writable(0);
export const likedDescStore = writable('');
export const likedDescToDelete = writable<number | null>(null);

const allowedEmails = [
    "potociar@pozemkov.cz",
    "karasek@pozemkov.cz",
    "jan.karasek2@gmail.com",
    "rhartczech@gmail.com",
    "radikholub1@seznam.cz",
    "martin.holub@pozemkov.cz",
    "martinholub1412@seznam.cz",
    "lordovcz@gmail.com",
];

const allowedEmailsHledac = [
    "jakub.uradnik@gmail.com",
    'pozemkov.garaze@seznam.cz'
];

const allowedEmailsPopup = [
    "pozemkov.garaze@seznam.cz"
];

export const isAdmin = derived(userAuth, ($userAuth) => {
    return allowedEmails.includes($userAuth?.email ?? "");
});

export const isHledacAllowed = derived(userAuth, ($userAuth) => {
    return allowedEmailsHledac.includes($userAuth?.email ?? "");
});

export const isPopupAllowed = derived(userAuth, ($userAuth) => {
    return allowedEmailsPopup.includes($userAuth?.email ?? "");
});

export const fingerprint = writable('');