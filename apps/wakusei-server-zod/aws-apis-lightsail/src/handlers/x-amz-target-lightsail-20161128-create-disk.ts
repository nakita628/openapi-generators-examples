import { os } from '@orpc/server'
import { CreateDiskRequestSchema, CreateDiskResultSchema } from '../components'

export const postXAmzTargetLightsail20161128CreateDisk = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateDisk',
    description:
      '<p>Creates a block storage disk that can be attached to an Amazon Lightsail instance in the same Availability Zone (e.g., <code>us-east-2a</code>).</p> <p>The <code>create disk</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateDiskRequestSchema)
  .output(CreateDiskResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
