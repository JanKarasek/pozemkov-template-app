<script lang="ts">
    import Icon from "@iconify/svelte";
    import { popup } from "@skeletonlabs/skeleton";
    import { slide } from "svelte/transition";
    import { quintOut } from 'svelte/easing';
    import { isAdmin } from "$lib/stores/general";

    let showBaseMapSwitcher: boolean = false;
    export let currentBaseMap: string = 'Orto';
    export let isReportMap: boolean = false;

    const switchBaseMap = (type: string) => {
        currentBaseMap = type;
    }

    const getBaseMapIcon = (type: string) => {
        switch (type) {
            case 'Empty':
                return 'tabler:map-off';
            case 'OSM':
                return 'material-symbols:location-on-outline';
            case 'ZTM':
                return 'material-symbols:map-outline';
            case 'Orto':
                return 'material-symbols:satellite-alt-outline-rounded';
            case 'KatastrOrto':
                return 'mdi:land-plots-marker';
            case 'NesouladOrto':
                return 'material-symbols:gpp-bad-outline';
            case 'Katastr':
                return 'mdi:land-plots';
            case 'Orientace':
                return 'iconoir:sun-light';
             case 'Sklon':
                return 'mdi:slope-uphill';
             case 'Hillshade':
                return 'ic:baseline-terrain';                                              
            default:
                return 'material-symbols:map-outline';
        }
    }

</script>

<button
            type="button"
            class="bg-white rounded-full p-2 shadow-md hover:bg-surface-50 transition-all duration-200"
            on:click={() => showBaseMapSwitcher = !showBaseMapSwitcher}
            use:popup={{
                event: 'hover',
                target: 'basemaps-popup',
                placement: 'right'
            }}
        >
            <span class="pointer-events-none"
                ><Icon icon="{getBaseMapIcon(currentBaseMap)}" width="22" height="22" /></span
            >

        </button>

        <div
				class="card z-10 w-32 border-none bg-white p-2 text-center hide-on-mobile shadow-md"
				data-popup="basemaps-popup"
			>
				<span class="text-xs text-gray-950">Podkladové mapy</span>
			</div>

{#if showBaseMapSwitcher}
        <div class="absolute bottom-12 z-10" transition:slide={{ duration: 300, easing: quintOut, axis: 'y' }}>
            <div class="flex flex-col gap-1 justify-end sm:justify-start items-start w-auto h-[150px] sm:h-auto flex-wrap sm:flex-nowrap"> 
                <button
                    type="button"
                    class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'Empty' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                    on:click={() => switchBaseMap('Empty')}
                    use:popup={{
                        event: 'hover',
                        target: 'Empty',
                        placement: 'right'
                    }}
                >
                    <span class="pointer-events-none"
                        ><Icon icon="{getBaseMapIcon('Empty')}" width="22" height="22" /></span
                    >
                </button>
                <button
                    type="button"
                    class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'OSM' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                    on:click={() => switchBaseMap('OSM')}
                    use:popup={{
                        event: 'hover',
                        target: 'OSM',
                        placement: 'right'
                    }}
                >
                    <span class="pointer-events-none"
                        ><Icon icon="{getBaseMapIcon('OSM')}" width="22" height="22" /></span
                    >
                    
                </button>

                <button
                    type="button"
                    class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'ZTM' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                    on:click={() => switchBaseMap('ZTM')}
                    use:popup={{
                        event: 'hover',
                        target: 'ZTM',
                        placement: 'right'
                    }}
                >
                    <span class="pointer-events-none"
                        ><Icon icon="{getBaseMapIcon('ZTM')}" width="22" height="22" /></span
                    >
                    
                </button>

                <button
                    type="button"
                    class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'Orto' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                    on:click={() => switchBaseMap('Orto')}
                    use:popup={{
                        event: 'hover',
                        target: 'Ortofoto',
                        placement: 'right'
                    }}
                >
                    <span class="pointer-events-none"
                        ><Icon icon="{getBaseMapIcon('Orto')}" width="22" height="22" /></span
                    >
                </button>  
                {#if isReportMap}
                    <button
                        type="button"
                        class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'KatastrOrto' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                        on:click={() => switchBaseMap('KatastrOrto')}
                        use:popup={{
                            event: 'hover',
                            target: 'KatastrOrto',
                            placement: 'right'
                        }}
                    >
                        <span class="pointer-events-none">
                            <Icon icon="{getBaseMapIcon('KatastrOrto')}" width="22" height="22" />
                        </span>
                    </button>

                    <!-- Orientace -->
                    <button
                        type="button"
                        class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'Orientace' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                        on:click={() => switchBaseMap('Orientace')}
                        use:popup={{ event: 'hover', target: 'Orientace', placement: 'right' }}
                    >
                        <span class="pointer-events-none">
                            <Icon icon="{getBaseMapIcon('Orientace')}" width="22" height="22" />
                        </span>
                    </button>

                    <!-- Sklon -->
                    <button
                        type="button"
                        class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'Sklon' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                        on:click={() => switchBaseMap('Sklon')}
                        use:popup={{
                            event: 'hover',
                            target: 'Sklon',
                            placement: 'right'
                        }}
                    >
                        <span class="pointer-events-none">
                            <Icon icon="{getBaseMapIcon('Sklon')}" width="22" height="22" />
                        </span>
                    </button>
                    <!-- Hillshade -->
                    <button
                        type="button"
                        class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'Hillshade' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                        on:click={() => switchBaseMap('Hillshade')}
                        use:popup={{
                            event: 'hover',
                            target: 'Hillshade',
                            placement: 'right'
                        }}
                    >
                        <span class="pointer-events-none">
                            <Icon icon="{getBaseMapIcon('Hillshade')}" width="22" height="22" />
                        </span>
                    </button>                    
                {/if}

                {#if $isAdmin && !isReportMap} <!-- Nesoulady vrstva -->
                    <button
                        type="button"
                        class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'NesouladOrto' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                        on:click={() => switchBaseMap('NesouladOrto')}
                        use:popup={{
                            event: 'hover',
                            target: 'NesouladOrto',
                            placement: 'right'
                        }}
                    >
                        <span class="pointer-events-none"
                            ><Icon icon="{getBaseMapIcon('NesouladOrto')}" width="22" height="22" /></span
                        >
                    </button>               
                {/if}
                <button
                    type="button"
                    class="rounded-full p-2 font-bold shadow-md {currentBaseMap === 'Katastr' ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200'}"
                    on:click={() => switchBaseMap('Katastr')}
                    use:popup={{
                        event: 'hover',
                        target: 'Katastr',
                        placement: 'right'
                    }}
                >
                    <span class="pointer-events-none"
                        ><Icon icon="{getBaseMapIcon('Katastr')}" width="22" height="22" /></span
                    >
                </button>
                <div
                    class="bg-white card border-none p-2 shadow-md hide-on-mobile"
                    data-popup="OSM"
                >
                    <span class="text-gray-950 text-xs">OSM</span>
                </div>
                <div
                    class="bg-white card border-none p-2 shadow-md hide-on-mobile"
                    data-popup="Ortofoto"
                >
                    <span class="text-gray-950 text-xs">ORTOFOTO</span>
                </div>
                <div
                    class="bg-white card border-none p-2 shadow-md hide-on-mobile"
                    data-popup="Katastr"
                >
                    <span class="text-gray-950 text-xs">KATASTR</span>
                </div>
                <div
                    class="bg-white card border-none p-2 shadow-md hide-on-mobile"
                    data-popup="Empty"
                >
                    <span class="text-gray-950 text-xs">PRÁZDNÁ</span>
                </div>
                <div
                    class="bg-white card border-none p-2 shadow-md w-auto whitespace-nowrap hide-on-mobile text-center"
                    data-popup="ZTM"
                >
                    <span class="text-gray-950 text-xs">SVĚTLÁ CARTO</span>
                </div>
            </div>
            
        </div>
        
    {/if}
    {#if isReportMap}
        <div
            class="bg-white card border-none p-2 shadow-md hide-on-mobile w-[146px]"
            data-popup="KatastrOrto"
        >
            <span class="text-gray-950 text-xs">KATASTR + ORTOFOTO</span>
        </div>

        <div class="bg-white card border-none p-2 shadow-md hide-on-mobile" data-popup="Orientace">
            <span class="text-gray-950 text-xs">ORIENTACE</span>
        </div>

        <div class="bg-white card border-none p-2 shadow-md hide-on-mobile" data-popup="Sklon">
            <span class="text-gray-950 text-xs">SKLON</span>
        </div>

        <div class="bg-white card border-none p-2 shadow-md hide-on-mobile" data-popup="Sklon">
            <span class="text-gray-950 text-xs">STÍNOVANÝ RELIÉF</span>
        </div>        
    {/if}

    
    {#if $isAdmin && !isReportMap}
        <div
            class="bg-white card border-none p-2 shadow-md hide-on-mobile"
            data-popup="NesouladOrto"
        >
            <span class="text-gray-950 text-xs">NESOULADY</span>
        </div>              
    {/if}
    
