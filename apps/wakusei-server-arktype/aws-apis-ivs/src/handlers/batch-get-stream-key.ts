import { os } from '@orpc/server'
import { type } from 'arktype'
import { BatchGetStreamKeyResponseSchema, StreamKeyArnSchema } from '../components'

export const postBatchGetStreamKey = os
  .route({
    method: 'POST',
    path: '/BatchGetStreamKey',
    description: 'Performs <a>GetStreamKey</a> on multiple ARNs simultaneously.',
    successDescription: 'Success',
  })
  .input(
    type({
      arns: type(type(StreamKeyArnSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Array of ARNs, one per stream key.'),
    }),
  )
  .output(BatchGetStreamKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
