import { os } from '@orpc/server'
import * as v from 'valibot'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

export const postBatchGetChannel = os
  .route({
    method: 'POST',
    path: '/BatchGetChannel',
    description: 'Performs <a>GetChannel</a> on multiple ARNs simultaneously.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      arns: v.pipe(
        v.pipe(v.array(ChannelArnSchema), v.minLength(1), v.maxLength(50)),
        v.description('Array of ARNs, one per channel.'),
      ),
    }),
  )
  .output(BatchGetChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
