import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGetTopic = os
  .route({
    method: 'POST',
    path: '/get_topic',
    summary: 'looks up topic by ID.',
    successDescription: 'returns topic info',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
