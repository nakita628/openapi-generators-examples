import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListWorkerBlocksResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
    description:
      'The <code>ListWorkersBlocks</code> operation retrieves a list of Workers who are blocked from working on your HITs.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListWorkerBlocksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
