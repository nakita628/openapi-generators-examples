import { os } from '@orpc/server'
import { ListTagsOfResourceInputSchema, ListTagsOfResourceOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListTagsOfResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource',
    description:
      '<p>List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times per second, per account.</p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(ListTagsOfResourceInputSchema)
  .output(ListTagsOfResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
