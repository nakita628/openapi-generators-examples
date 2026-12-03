import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResultSchema } from '../components'

export const postXAmzTargetLightsail20161128UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.UntagResource',
    description:
      '<p>Deletes the specified set of tag keys and their values from the specified Amazon Lightsail resource.</p> <p>The <code>untag resource</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>resource name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
