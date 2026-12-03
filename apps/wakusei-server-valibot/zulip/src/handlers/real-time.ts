import { os } from '@orpc/server'

export const postRealTime = os
  .route({
    method: 'POST',
    path: '/real-time',
    tags: ['real_time_events'],
    description: '(Ignored)\n',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
