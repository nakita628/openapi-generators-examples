import { os } from '@orpc/server'

export const getShippingProviders = os
  .route({
    method: 'GET',
    path: '/shipping/providers',
    tags: ['shipping'],
    summary: 'List of supported shipping providers',
    description: 'List of supported shipping providers',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShippingRegions = os
  .route({ method: 'GET', path: '/shipping/regions', tags: ['shipping'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
