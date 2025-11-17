<script lang="ts">
    import Icon from "@iconify/svelte";
    import { popup } from "@skeletonlabs/skeleton";
    import { slide } from "svelte/transition";
    import { quintOut } from 'svelte/easing';
    import { onMount } from 'svelte';
    import Overlay from 'ol/Overlay';

    export let showMeasurement: boolean = false;
    export let drawTypes: String = 'LineString'


</script>

<button
		type="button"
		class="rounded-full font-bold p-2 shadow-md {showMeasurement ? 'variant-filled-error' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
		on:click={() => showMeasurement = !showMeasurement}
		use:popup={{
			event: 'hover',
			target: 'measure-popup',
			placement: 'right'
		}}
	>
		<span class="pointer-events-none"
			><Icon icon="hugeicons:tape-measure" width="22" height="22" /></span
		>
	</button>

    <div
		class=" z-10 border-none {showMeasurement ? 'hidden' : 'card bg-white'} p-2 text-center shadow-sm hide-on-mobile"
		data-popup="measure-popup"
	>
		<span class="text-xs {showMeasurement ? 'text-white' : 'text-gray-950'}">Měření</span>
	</div>

{#if showMeasurement}
    <div class="absolute top-0 left-12 z-10 p-3 px-4 bg-white rounded-md shadow-lg" transition:slide={{ duration: 300, easing: quintOut, axis: 'y' }}>
        <div class="">
            <div class="flex gap-2">
                <label class="text-sm flex gap-1 cursor-pointer">
                    <input
                        class="radio"
                        type="radio"
                        name="radio-direct"
                        value="LineString"
                        bind:group={drawTypes}
                    />
                    Linie
                </label>

                <label class="text-sm flex gap-1 cursor-pointer">
                    <input
                        class="radio"
                        type="radio"
                        name="radio-direct"
                        value="Polygon"
                        bind:group={drawTypes}
                    />
                    Plocha
                </label>
            </div>
            <div class="mt-3">
                <button
                    type="button"
                    class="variant-filled-warning btn bg-error-600 px-2 py-2 rounded-md shadow-sm"
                    on:click={() => showMeasurement = false}
                >
                    <span><Icon icon="mdi:times" class="text-white" width="17" height="17" /></span>
                    <span class="text-sm text-white"
                        ><h1 class="title-small-thin !text-xs !text-white">
                            Ukončit měření
                        </h1></span
                    >
                </button>
            </div>
        </div> 
    </div>
	
{/if}
