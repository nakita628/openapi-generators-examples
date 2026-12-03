import { os } from '@orpc/server'

export const getWebcron = os
  .route({
    method: 'GET',
    path: '/webcron',
    tags: ['webcron'],
    summary: 'Executes the task scheduler via a webcron service',
    description: 'Executes the task scheduler via a webcron service',
    successDescription: 'Success response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
