import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResultSchema } from '../components'

export const postXAmzTargetAmazonSSMListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListTagsForResource',
    description:
      '<p>Returns a list of the tags assigned to the specified resource.</p> <p>For information about the ID format for each supported resource type, see <a>AddTagsToResource</a>.</p>',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
