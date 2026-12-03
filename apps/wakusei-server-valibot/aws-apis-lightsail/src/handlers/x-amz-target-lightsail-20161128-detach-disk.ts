import { os } from '@orpc/server'
import { DetachDiskRequestSchema, DetachDiskResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DetachDisk = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DetachDisk',
    description:
      '<p>Detaches a stopped block storage disk from a Lightsail instance. Make sure to unmount any file systems on the device within your operating system before stopping the instance and detaching the disk.</p> <p>The <code>detach disk</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DetachDiskRequestSchema)
  .output(DetachDiskResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
