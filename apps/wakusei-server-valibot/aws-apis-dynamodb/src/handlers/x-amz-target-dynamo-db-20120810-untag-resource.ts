import { os } from '@orpc/server'
import { UntagResourceInputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.UntagResource',
    description:
      '<p>Removes the association of tags from an Amazon DynamoDB resource. You can call <code>UntagResource</code> up to five times per second, per account. </p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(UntagResourceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
