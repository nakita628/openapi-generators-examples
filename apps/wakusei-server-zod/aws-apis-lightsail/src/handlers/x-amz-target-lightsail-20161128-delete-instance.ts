import { os } from '@orpc/server'
import { DeleteInstanceRequestSchema, DeleteInstanceResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteInstance',
    description:
      '<p>Deletes an Amazon Lightsail instance.</p> <p>The <code>delete instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteInstanceRequestSchema)
  .output(DeleteInstanceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
