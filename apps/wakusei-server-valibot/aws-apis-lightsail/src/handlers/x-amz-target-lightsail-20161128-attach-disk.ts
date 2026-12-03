import { os } from '@orpc/server'
import { AttachDiskRequestSchema, AttachDiskResultSchema } from '../components'

export const postXAmzTargetLightsail20161128AttachDisk = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.AttachDisk',
    description:
      '<p>Attaches a block storage disk to a running or stopped Lightsail instance and exposes it to the instance with the specified disk name.</p> <p>The <code>attach disk</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(AttachDiskRequestSchema)
  .output(AttachDiskResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
