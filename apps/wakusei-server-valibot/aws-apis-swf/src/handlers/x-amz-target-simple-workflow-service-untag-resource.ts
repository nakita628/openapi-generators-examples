import { os } from '@orpc/server'
import { UntagResourceInputSchema } from '../components'

export const postXAmzTargetSimpleWorkflowServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SimpleWorkflowService.UntagResource',
    description: 'Remove a tag from a Amazon SWF domain.',
    successDescription: 'Success',
  })
  .input(UntagResourceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
