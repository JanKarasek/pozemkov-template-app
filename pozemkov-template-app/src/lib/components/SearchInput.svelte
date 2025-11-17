<script lang="ts">
	import Icon from '@iconify/svelte';

	export let value: string = '';
	export let placeholder: string = 'Zadejte adresu nebo parcelu';

	export let onInput: (event: Event) => void;
	export let onFocus: (event: Event) => void;
	export let onClear: (event: Event) => void;
	function clearInput(e) {
		value = '';
		onClear?.(e);
	}
</script>

<div class="relative w-full">
	<Icon
		icon="la:search"
		class="absolute left-4 top-1/2 -translate-y-1/2 transform text-lg text-gray-400"
	/>

	<input
		class="w-full rounded-2xl border-0 bg-white py-2 pl-10 pr-10 sm:text-sm xs:text-md shadow-md focus:ring-primary-200"
		{placeholder}
		bind:value
		on:input={(e) => onInput?.(e)}
		on:focus={(e) => onFocus?.(e)}
		autocomplete="off"
	/>

	{#if value}
		<button
			on:click={clearInput}
			class="absolute right-4 top-1/2 -translate-y-1/2 transform cursor-pointer text-lg text-gray-400 hover:text-primary-600"
		>
			<Icon icon="la:times" />
		</button>
	{/if}
</div>
