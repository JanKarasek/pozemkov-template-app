import { browser, dev } from '$app/environment'
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from '$env/static/public'
import posthog from 'posthog-js'
import type { LayoutLoad } from './$types'
import { createBrowserClient, createServerClient, isBrowser, parseCookieHeader } from '@supabase/ssr'
import mixpanel from 'mixpanel-browser'

export const load: LayoutLoad = async ({ fetch, data, depends }) => {
  depends('supabase:auth');

  const supabase = createBrowserClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
    db: { schema: 'app' },
    global: {
      fetch,
    },
  });

  if (browser) {
    if (dev) {
      posthog.init(
        'phc_QabKl5QEh5ZegVhT2ImjJrfXoz98vNHQsevvUnRZ82G',
        {
          api_host: 'https://site.pozemkov.cz/ingest',
          person_profiles: 'identified_only',
          capture_pageview: false,
          capture_pageleave: false
        }
      );
    } else {
      posthog.init(
        'phc_kfJOCMLZYi2pHkYB6uXPsxwRxbHMvOZWT8LPG1UuTMu',
        {
          api_host: 'https://site.pozemkov.cz/ingest',
          capture_pageview: false,
          capture_pageleave: false
        }
      );
    }

    // USE BROWSER MIXPANEL FOR PAGE VIEW ONLY!
    if (dev) {
      // devel mixpanel
      mixpanel.init('c8b4ffc0c31b74c523e18332f22abeef', { debug: true, track_pageview: "url-with-path" });
    } else {
      // prod mixpanel
      mixpanel.init('5d6e7b97762c8218d2abcfd67eaf9512', { track_pageview: "url-with-path" });
    }
  }

  const {
    data: { session },
  } = await supabase.auth.getSession()

  return { supabase, session }
};