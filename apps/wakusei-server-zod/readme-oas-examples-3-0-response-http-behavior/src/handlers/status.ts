import { os } from '@orpc/server'

export const getStatus302 = os
  .route({
    method: 'GET',
    path: '/status/302',
    summary: 'Redirect',
    description: 'Returns a `302 Found` status',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatus204 = os
  .route({
    method: 'GET',
    path: '/status/204',
    summary: 'No content',
    description: 'Returns a `204 No Content` with no body',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
