import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      frontendApi: z.string().exactOptional(),
      frontend_api: z.string().exactOptional(),
      publishable_key: z.string().exactOptional(),
      proxy_url: z.string().exactOptional(),
      domain: z.string().exactOptional(),
      sign_in_url: z.string().exactOptional(),
      use_domain_for_script: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
