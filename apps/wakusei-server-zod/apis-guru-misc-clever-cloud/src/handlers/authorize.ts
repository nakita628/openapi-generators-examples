import { os } from '@orpc/server'

export const postAuthorize = os
  .route({
    method: 'POST',
    path: '/authorize',
    tags: ['all'],
    description: 'Handled by our API.',
    successDescription: 'authorize',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
