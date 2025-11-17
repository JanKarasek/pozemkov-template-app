<script lang="ts">
    import Icon from "@iconify/svelte";
    import { popup } from "@skeletonlabs/skeleton";
    import { slide } from "svelte/transition";
    import { quintOut } from 'svelte/easing';

    let showOrtoSwitcher: boolean = false;

    const years = ['2023 - 2024', '2021 - 2022', '2019 - 2020', '2017 - 2018', '2015 - 2016', '2013 - 2014', '2012 - 2013', '2009 - 2011', '2006 - 2008', '2003 - 2005', '1947 - 1958', '1869 - 1885', '1836 - 1852'];

    export let currentOrtoYear: string = '2023 - 2024';


</script>


    <button
        type="button"
        class="bg-white rounded-full px-2 py-2 text-xs shadow-md ml-1 w-18 text-gray-950 hover:bg-surface-50 transition-all duration-200"
        on:click={() => showOrtoSwitcher = !showOrtoSwitcher}
        use:popup={{
            event: 'hover',
            target: 'ortoYear',
            placement: 'right'
        }}
    >
        <span>{currentOrtoYear}</span>
    </button>

    {#if showOrtoSwitcher}
            <div class="z-10 flex flex-col absolute bottom-12 sm:left-11 sm:right-auto left-auto right-0 gap-1 w-auto" transition:slide={{ duration: 300, easing: quintOut, axis: 'y' }}>

                {#each years as year}
                    
                        <button
                        type="button"
                        class="rounded-full px-2 py-2 text-xs shadow-md { currentOrtoYear === year ? 'text-white bg-primary-500' : 'bg-white hover:bg-surface-50 transition-all duration-200' }"
                        on:click={() => currentOrtoYear = year}
                    >
                        <span class="pointer-events-none whitespace-nowrap"
                            >{year}</span
                        >
                    </button>
                {/each}
            </div>
            
    {/if}