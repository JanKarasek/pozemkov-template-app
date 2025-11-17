<script>

	import { slide } from "svelte/transition";

</script>
<div class="flex h-full w-full flex-col p-2" in:slide out:slide>
    <div class="placeholder my-2 h-8 w-full animate-pulse rounded-lg bg-gray-200" />
    <div class="placeholder mb-2 h-8 w-full animate-pulse rounded-lg bg-gray-200" />
    <div class="placeholder mb-2 h-8 w-full animate-pulse rounded-lg bg-gray-200" />
    <div class="placeholder mb-2 h-8 w-full animate-pulse rounded-lg bg-gray-200" />
</div>