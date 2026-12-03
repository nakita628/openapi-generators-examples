import { os } from '@orpc/server'

export const postSupportEcho = os
  .route({
    method: 'POST',
    path: '/support/echo',
    tags: ['echo'],
    summary: 'Return your POSTed data for testing',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
