import { os } from '@orpc/server'
import { type } from 'arktype'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

export const postBatchGetChannel = os
  .route({
    method: 'POST',
    path: '/BatchGetChannel',
    description: 'Performs <a>GetChannel</a> on multiple ARNs simultaneously.',
    successDescription: 'Success',
  })
  .input(
    type({
      arns: type(type(ChannelArnSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Array of ARNs, one per channel.'),
    }),
  )
  .output(BatchGetChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
