import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = (async ({ locals, url, request }) => {
    const mapLatitude = url.searchParams.get("lat");
    const mapLongitude = url.searchParams.get("lon");
    const mapZoom = url.searchParams.get("zoom");
    const parcelId = url.searchParams.get("parcelId");

    return {
        mapLatitude: mapLatitude,
        mapLongitude: mapLongitude,
        mapZoom: mapZoom,
        parcelId: parcelId
    }
}) satisfies PageServerLoad;