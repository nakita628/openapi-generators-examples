import { os } from '@orpc/server'
import * as z from 'zod'

export const getTopicTopicName = os
  .route({
    method: 'GET',
    path: '/topic/{topic_name}',
    summary: 'Topic',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      topic_name: z.string(),
      message: z.string().exactOptional(),
      base64_message: z.string().exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
