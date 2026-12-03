import { os } from '@orpc/server'

export const postRestErrorHandling = os
  .route({
    method: 'POST',
    path: '/rest-error-handling',
    tags: ['real_time_events'],
    summary: 'Error handling',
    description: 'Common error to many endpoints\n',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
