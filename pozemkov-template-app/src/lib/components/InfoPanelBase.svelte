<script lang="ts">
	import type { SvelteComponent } from 'svelte';
    import { TabGroup, Tab } from '@skeletonlabs/skeleton';

	// Stores
	import { getModalStore } from '@skeletonlabs/skeleton';
    import Icon from '@iconify/svelte';

	// Props
	/** Exposes parent props to this component. */
	export let parent: SvelteComponent;

	const modalStore = getModalStore();

	// Notes: Use `w-screen h-screen` to fit the visible canvas size.
	const cBase = 'bg-surface-100-800-token w-screen h-screen px-4 pb-4 flex flex-col';

    let tabSet: number = 0;
</script>

{#if $modalStore[0]}
	<div class="modal-example-fullscreen {cBase} overflow-y-auto scroll-div-global">
        <div class="flex w-full justify-between mb-4 sticky top-0 bg-surface-100-800-token py-4">
            <div>
                <a href="https://pozemkov.cz" target="_blank" class="anchor">
                    <img
                        src="/img/pozemkov-logo.png"
                        class="z-50 flex w-48"
                        alt="Pozemkov.cz | Online srovnávač a vyhledávač pozemků"
                    />
                </a>
            </div>
            
            <div>
                <button class="btn variant-filled-primary text-sm" on:click={parent.onClose}> <Icon class="mr-1" icon="material-symbols:close" width="20" height="20"/> Zavřít</button>
            </div>
			
        </div>
        <div class="flex w-full items-center">
            <TabGroup class="w-full h-full">
                <Tab bind:group={tabSet} name="tab1" value={0}>
                    <div class="flex items-center gap-2">
                        <Icon icon="material-symbols:info-outline" width="20" height="20"/>
                        <span>Info</span>
                    </div>
                </Tab>
                <Tab bind:group={tabSet} name="tab2" value={1}>
                    <div class="flex items-center gap-2">
                        <Icon icon="material-symbols:question-mark" width="20" height="20"/>
                        <span>FAQ</span>
                    </div>
                </Tab>
                <Tab bind:group={tabSet} name="tab3" value={2}>
                    <div class="flex items-center gap-2">
                        <Icon icon="material-symbols:database-outline" width="20" height="20"/>
                        <span>Data</span>
                    </div>
                    
                </Tab>
                <!-- Tab Panels --->
                <svelte:fragment slot="panel">
                    {#if tabSet === 0}
                    <div class="flex flex-col gap-2 p-3 h-full ">
                        <span class="text-2xl font-semibold mb-4">Informace o aplikaci</span>
                        <div class="flex flex-col gap-2 text-sm sm:text-base mb-5">
                           <span>Nacházíte se na vedlejší aplikaci <a class="anchor" href="https://pozemkov.cz" target="_blank">Pozemkov.cz</a>, která zobrazuje veškerou technickou infrastrukturu na území ČR. Aplikace vznikla díky zpřístupnění dat Digitální technické mapy krajů (DTM krajů) na portálu <a href="https://www.cuzk.cz/DMVS/O-IS-DMVS.aspx" target="_blank" class="anchor">IS DMVS</a> od ČÚZK. Data se do systému postupně nahrávají, takže ještě není pokryta celá ČR. Vrstvy se zobrazují až od určitého přiblížení, takže pokud data nevidíte, tak buď ještě nejsou v systému, nebo se zkuste přiblížit, aby se zobrazily.</span>
                        </div>
                        <div class="flex flex-col gap-2 text-sm sm:text-base mb-5 bg-surface-200 rounded-lg p-2">
                            <span class="text-lg font-semibold">Připravujeme</span>
                            <span>- Zobrazení jednotlivých vrstev v mapě společně s legendou</span>
                            <span>- Lepší výběr a interpretace prvků</span>
                            <span>- Integrace dat přímo do hlavní aplikace</span>
                        </div>
                        <hr>
                        <div class="flex">
                            <span class=""> Verze aplikace: <span class="text-primary-700 text-lg font-semibold">Beta 0.3</span></span>

                        </div>
                    </div>
                    {:else if tabSet === 1}
                    <div class="flex flex-col gap-2 p-3 h-full">
                        <span class="text-2xl font-semibold mb-4">Nejčastěji kladené otázky</span>
                        <div class="flex flex-col text-sm sm:text-base gap-1 mb-3">
                            <span class="font-semibold">Proč u mé parcely nejsou inženýrské sítě?</span>
                            <span class="">Data čerpáme z IS DMVS. který byl zveřejněn teprve 1.7.2024, data se do systému postupně nahrávají. Není tak pokryta celá ČR, ale zanedlouho by měla být.</span>             
                        </div>
                        <div class="flex flex-col text-sm sm:text-base gap-1 mb-3">
                            <span class="font-semibold">Proč nevidím katastrální podkladovou mapu?</span>
                            <span class="">Mapa se zobrauje až od velkého přiblížení. Pro zobrazení katastrální mapy se prosím zkuste v mapě přiblížit co nejvíce.</span>             
                        </div>
                    </div>
                    {:else if tabSet === 2}
                        
                        
                        <div class="flex flex-col gap-2 p-3 h-full">
                            <span class="text-2xl font-semibold mb-3">Použitá data</span>
                            <dl class="list-dl">
                                <div>
                                    <span class="badge variant-filled"><Icon icon="material-symbols:database-outline" width="20" height="20"/></span>
                                    <a class="flex-auto anchor" href="https://www.cuzk.cz/DMVS/O-IS-DMVS.aspx" target="_blank">
                                        <dt>Data technické infrastruktury</dt>
                                        <dd class="text-sm">ČÚZK - IS DMVS</dd>
                                    </a>
                                </div>
                                <div>
                                    <span class="badge variant-filled"><Icon icon="material-symbols:database-outline" width="20" height="20"/></span>
                                    <a class="flex-auto anchor" href="https://geoportal.cuzk.cz/(S(c1yq2tfo4kryksxa1whb2hlf))/Default.aspx?mode=TextMeta&side=wms.verejne&text=WMS.verejne.uvod&head_tab=sekce-03-gp&menu=311" target="_blank">
                                        <dt>Podkladové mapy</dt>
                                        <dd class="text-sm">ČÚZK - WMS služby</dd>
                                    </a>
                                </div>
                            </dl>
                        </div>
                    {/if}
                </svelte:fragment>
            </TabGroup>
        </div>
        
	</div>
{/if}