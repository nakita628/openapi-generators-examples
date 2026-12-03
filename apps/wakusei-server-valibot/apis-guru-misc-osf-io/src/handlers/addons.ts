import { os } from '@orpc/server'

export const getAddons = os
  .route({
    method: 'GET',
    path: '/addons/',
    tags: ['Addons'],
    summary: 'List all addons',
    description:
      '\nA paginated list of addons configurable with the OSF, for read purposes only.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 addons. Each resource in the array is a separate addon object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
