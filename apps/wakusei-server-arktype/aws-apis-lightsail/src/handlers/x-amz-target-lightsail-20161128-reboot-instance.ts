import { os } from '@orpc/server'
import { RebootInstanceRequestSchema, RebootInstanceResultSchema } from '../components'

export const postXAmzTargetLightsail20161128RebootInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.RebootInstance',
    description:
      '<p>Restarts a specific instance.</p> <p>The <code>reboot instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(RebootInstanceRequestSchema)
  .output(RebootInstanceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
