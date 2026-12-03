import { os } from '@orpc/server'

export const postTestSync = os
  .route({
    method: 'POST',
    path: '/test/sync',
    tags: ['Administration'],
    summary: 'Test synchronization on a random connection.',
    description: 'It can be used to test receiving data on your webhooks.<br><br>',
    successDescription: 'standard HTTP response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestWebhooks = os
  .route({
    method: 'POST',
    path: '/test/webhooks',
    tags: ['Administration'],
    summary: 'Test synchronization on a random connection.',
    description: 'It can be used to test receiving data on your webhooks.<br><br>',
    successDescription: 'standard HTTP response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
