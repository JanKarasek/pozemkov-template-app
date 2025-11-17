<script lang="ts">
	import { computePosition, autoUpdate, offset, shift, flip, arrow } from '@floating-ui/dom';

	import '../app.pcss';
	import '@fontsource/poppins';
	import {
		Modal,
		storePopup,
		type ModalComponent,
		initializeStores,
		Toast
	} from '@skeletonlabs/skeleton';
	import { browser } from '$app/environment';
	import { afterNavigate, beforeNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import { isUndefinedNullZeroOrEmpty } from '../utils/validation';
	import posthog from 'posthog-js';
	import mixpanel from 'mixpanel-browser';
	import type { LayoutData } from './$types';
	import InfoPanelBase from '$lib/components/InfoPanelBase.svelte';

	export let data: LayoutData;

	initializeStores();

	storePopup.set({
		computePosition,
		autoUpdate,
		offset,
		shift,
		flip,
		arrow
	});

	function trackPageViewOnlyIfNoMapMovement() {
		if (
			($page.route.id === '/' &&
				isUndefinedNullZeroOrEmpty($page.url.searchParams.get('lat')) &&
				isUndefinedNullZeroOrEmpty($page.url.searchParams.get('lon'))) ||
			$page.route.id != '/'
		) {
			posthog.capture('$pageview');
		}
	}

	function trackPageLeaveOnlyIfNoMapMovement() {
		if (
			($page.route.id === '/' &&
				isUndefinedNullZeroOrEmpty($page.url.searchParams.get('lat')) &&
				isUndefinedNullZeroOrEmpty($page.url.searchParams.get('lon'))) ||
			$page.route.id != '/'
		) {
			posthog.capture('$pageleave');
		}
	}

	if (browser) {
		beforeNavigate(() => trackPageViewOnlyIfNoMapMovement());
		afterNavigate(() => trackPageLeaveOnlyIfNoMapMovement());
	}

	const modalRegistry: Record<string, ModalComponent> = { infoPanelBase: { ref: InfoPanelBase } };
</script>

<svelte:head>
	<!-- Google Tag Manager -->
	<script>
		(function (w, d, s, l, i) {
			w[l] = w[l] || [];
			w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
			var f = d.getElementsByTagName(s)[0],
				j = d.createElement(s),
				dl = l != 'dataLayer' ? '&l=' + l : '';
			j.async = true;
			j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
			f.parentNode.insertBefore(j, f);
		})(window, document, 'script', 'dataLayer', 'GTM-K4HSQ9XJ');
	</script>
	<!-- End Google Tag Manager -->

	<meta
		name="viewport"
		content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
	/>
</svelte:head>

<!-- Google Tag Manager (noscript) -->
<noscript
	><iframe
		src="https://www.googletagmanager.com/ns.html?id=GTM-K4HSQ9XJ"
		height="0"
		width="0"
		style="display:none;visibility:hidden"
		title="Google Tag Manager"
	></iframe></noscript
>
<!-- End Google Tag Manager (noscript) -->

<Modal components={modalRegistry} />
<slot />
