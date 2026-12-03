import { os } from '@orpc/server'
import * as z from 'zod'

export const postGetTopic = os
  .route({
    method: 'POST',
    path: '/get_topic',
    summary: 'looks up topic by ID.',
    successDescription: 'returns topic info',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
