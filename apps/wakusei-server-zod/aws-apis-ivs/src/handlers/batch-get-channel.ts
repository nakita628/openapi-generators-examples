import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

export const postBatchGetChannel = os
  .route({
    method: 'POST',
    path: '/BatchGetChannel',
    description: 'Performs <a>GetChannel</a> on multiple ARNs simultaneously.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arns: z
        .array(ChannelArnSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Array of ARNs, one per channel.' }),
    }),
  )
  .output(BatchGetChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
