import { os } from '@orpc/server'
import { CreateInstancesRequestSchema, CreateInstancesResultSchema } from '../components'

export const postXAmzTargetLightsail20161128CreateInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateInstances',
    description:
      '<p>Creates one or more Amazon Lightsail instances.</p> <p>The <code>create instances</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateInstancesRequestSchema)
  .output(CreateInstancesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
