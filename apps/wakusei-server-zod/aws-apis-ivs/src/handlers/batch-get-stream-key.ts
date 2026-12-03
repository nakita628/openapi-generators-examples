import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchGetStreamKeyResponseSchema, StreamKeyArnSchema } from '../components'

export const postBatchGetStreamKey = os
  .route({
    method: 'POST',
    path: '/BatchGetStreamKey',
    description: 'Performs <a>GetStreamKey</a> on multiple ARNs simultaneously.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arns: z
        .array(StreamKeyArnSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Array of ARNs, one per stream key.' }),
    }),
  )
  .output(BatchGetStreamKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
