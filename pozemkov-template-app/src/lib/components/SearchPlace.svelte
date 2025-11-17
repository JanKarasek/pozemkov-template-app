<script lang="ts">
	import { fade, slide } from 'svelte/transition';
	import Icon from '@iconify/svelte';
	import { PUBLIC_MAPY_API_KEY } from '$env/static/public';
	import { browser } from '$app/environment';
	import MiniPlaceholder from './MiniPlaceholder.svelte';
	import SearchInput from './SearchInput.svelte';
	import { onMount } from 'svelte';

	export let zoomToPlaceDetail: any;

	let query = '';
	let results: { label: string; type: string; relevance: number; data: any; boundingbox: any }[] = [];
	let loading = false;
	let debounceTimeout: any;
	let dropdownVisible = false;

	async function fetchAndUpdateResults() {
		if (query.length === 0) {
			results = [];
			loading = false;
			return;
		}
		results = await fetchLocations(query);
		loading = false;
	}

	async function fetchLocations(query: string) {
		try {
			const API_KEY = PUBLIC_MAPY_API_KEY;
			const locationResponse = await fetch(
				`https://api.mapy.cz/v1/suggest?lang=cs&locality=cz&limit=5&type=regional,regional.country,regional.region,regional.municipality,regional.municipality_part,regional.street,poi&apikey=${API_KEY}&query=${encodeURIComponent(
					query
				)}`
			);
			const locationData = await locationResponse.json();
			return Array.isArray(locationData.items)
				? locationData.items.map(
						(item: { name: string; location: string; position: Array<string> }) => ({
							label: `${item.name}, ${item.location}`,
							data: item,
							boundingbox: item.position,
							type: 'location',
							relevance: calculateRelevance(`${item.name}, ${item.location}`, query)
						})
					)
				: [];
		} catch (error) {
			console.error('Error fetching locations:', error);
			return [];
		}
	}

	function calculateRelevance(label: string, query: string): number {
		if (label.toLowerCase() === query.toLowerCase()) return 100;
		if (label.toLowerCase().includes(query.toLowerCase())) return 50;
		return 10;
	}

	function zoomToResult(result: any) {
		dropdownVisible = false;
		query = result.label;
		zoomToPlaceDetail = result;
	}

	function handleInput(event: Event) {
		query = (event.target as HTMLInputElement).value;
		clearTimeout(debounceTimeout);
		loading = true;
		debounceTimeout = setTimeout(() => {
			fetchAndUpdateResults();
		}, 300);
	}

	function showDropdown() {
		dropdownVisible = true;
	}

	function hideDropdown(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (!target.closest('.dropdown-container')) {
			dropdownVisible = false;
		}
	}

	onMount(async () => {
		if (browser) {
			document.addEventListener('click', hideDropdown);
			const urlParams = new URLSearchParams(window.location.search);
			const searchText = urlParams.get('searchText');
			if (searchText) {
				query = searchText;
				await fetchAndUpdateResults();
				let resultToZoom = results.find((result) => result.label.toLowerCase() === searchText.toLowerCase());
				if (resultToZoom) {
					zoomToResult(resultToZoom);
				}
			}
		}
	});
</script>

<div class="block">
	<div class="absolute left-2 sm:left-14 top-2 z-20 w-full sm:max-w-sm max-w-[calc(100%-4rem)]">
		<div class="dropdown-container w-full rounded-2xl bg-gray-100 shadow-lg">
			<SearchInput
				bind:value={query}
				onInput={handleInput}
				onFocus={showDropdown}
				onClear={() => {
					query = '';
					results = [];
				}}
			/>

			{#if dropdownVisible}
				<div in:fade out:fade>
					<!-- Search results -->
					{#if loading}
						<div class="flex h-14 w-full items-center justify-center p-3">
							<MiniPlaceholder />
						</div>
					{:else if results.length > 0}
						<div class="flex flex-col gap-1.5 p-2 max-h-96 overflow-y-auto" in:slide out:slide>
							{#each results as result}
								<button
									class="flex w-full items-center gap-2 rounded-lg px-3 py-2 sm:py-1 transition-all hover:bg-surface-50"
									on:click={() => zoomToResult(result)}
								>
									<Icon
										icon="mdi:map-marker"
										class="text-primary-500 flex-shrink-0"
										width="20"
										height="20"
									/>
									<div class="flex flex-col gap-0.5 text-left">
										<span class="text-sm !text-slate-800">{result.label}</span>
									</div>
								</button>
							{/each}
						</div>
					{:else if query.length > 0 && !loading}
						<div class="flex h-14 w-full items-center justify-center p-3 text-center">
							<p class="text-gray-400 text-sm">Žádné výsledky pro <span class="text-gray-800">{query}</span></p>
						</div>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.dropdown-container {
		position: relative;
		z-index: 10;
		width: 100%;
	}

	input {
		width: 100%;
	}

	button {
		width: 100%;
		text-align: left;
	}
</style>
