import { os } from '@orpc/server'

export const getListingConditions = os
  .route({
    method: 'GET',
    path: '/listing_conditions',
    tags: ['listing_conditions'],
    summary: 'List of supported product conditions',
    description: 'List of supported product conditions',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
