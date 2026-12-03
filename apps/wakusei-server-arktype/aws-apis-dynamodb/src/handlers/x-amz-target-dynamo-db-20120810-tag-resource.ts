import { os } from '@orpc/server'
import { TagResourceInputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.TagResource',
    description:
      '<p>Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. </p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(TagResourceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
