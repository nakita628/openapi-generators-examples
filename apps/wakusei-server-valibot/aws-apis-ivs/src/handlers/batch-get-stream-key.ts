import { os } from '@orpc/server'
import * as v from 'valibot'
import { BatchGetStreamKeyResponseSchema, StreamKeyArnSchema } from '../components'

export const postBatchGetStreamKey = os
  .route({
    method: 'POST',
    path: '/BatchGetStreamKey',
    description: 'Performs <a>GetStreamKey</a> on multiple ARNs simultaneously.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      arns: v.pipe(
        v.pipe(v.array(StreamKeyArnSchema), v.minLength(1), v.maxLength(50)),
        v.description('Array of ARNs, one per stream key.'),
      ),
    }),
  )
  .output(BatchGetStreamKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
