import { os } from '@orpc/server'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status/',
    tags: ['status'],
    description:
      "A lightweight read-only endpoint for conveying NetBox's current operational status.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
