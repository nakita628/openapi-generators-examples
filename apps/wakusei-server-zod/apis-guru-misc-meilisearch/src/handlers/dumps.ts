import { os } from '@orpc/server'

export const postDumps = os
  .route({
    method: 'POST',
    path: '/dumps',
    tags: ['Dumps'],
    summary: 'Create a dump',
    description: 'Create a dump',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
