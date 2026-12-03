import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPublicInterstitial = os
  .route({
    method: 'GET',
    path: '/public/interstitial',
    tags: ['Miscellaneous'],
    summary: 'Returns the markup for the interstitial page',
    description:
      "The Clerk interstitial endpoint serves an html page that loads clerk.js in order to check the user's authentication state.\nIt is used by Clerk SDKs when the user's authentication state cannot be immediately determined.",
    successDescription: 'The interstitial page markup',
  })
  .input(
    v.object({
      frontendApi: v.optional(v.string()),
      frontend_api: v.optional(v.string()),
      publishable_key: v.optional(v.string()),
      proxy_url: v.optional(v.string()),
      domain: v.optional(v.string()),
      sign_in_url: v.optional(v.string()),
      use_domain_for_script: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
