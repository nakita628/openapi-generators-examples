import { os } from '@orpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

export const postXAmzTargetSimpleWorkflowServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SimpleWorkflowService.ListTagsForResource',
    description: 'List tags for a given domain.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceInputSchema)
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
