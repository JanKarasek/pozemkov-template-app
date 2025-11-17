<script lang="ts">
    import { browser } from "$app/environment";
    import BaseMap from "$lib/components/BaseMap.svelte";
    import type { PageData } from "./$types";

    export let data: PageData;
    let { mapLatitude, mapLongitude, mapZoom, supabase, parcelId } = data;
    $: ({ mapLatitude, mapLongitude, mapZoom, supabase, parcelId } = data);
</script>

<svelte:head>
    <title>Mapa inženýrských sítí | Pozemkov</title>
    <meta
        name="description"
        content="Prohlížejte zdarma naši mapu inženýrských sítí. Můžete vyhledávat kanalizační a vodovodní přípojky, přípojky elektřiny a plynu."
    />
    <meta
        name="robots"
        content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
    />
</svelte:head>

{#if browser}
    <BaseMap {mapLatitude} {mapLongitude} {mapZoom} {supabase} {parcelId} />
{/if}
