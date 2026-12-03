import { os } from '@orpc/server'

export const getCurrenciesDisplay = os
  .route({
    method: 'GET',
    path: '/currencies/display',
    tags: ['currencies'],
    summary: 'List of supported display currencies for browsing listings',
    description: 'List of supported display currencies for browsing listings',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCurrenciesListing = os
  .route({
    method: 'GET',
    path: '/currencies/listing',
    tags: ['currencies'],
    summary: 'List of supported listing currencies for shops',
    description: 'List of supported listing currencies for shops',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
