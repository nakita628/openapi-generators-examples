import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'frontendApi?': type('string'),
      'frontend_api?': type('string'),
      'publishable_key?': type('string'),
      'proxy_url?': type('string'),
      'domain?': type('string'),
      'sign_in_url?': type('string'),
      'use_domain_for_script?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
