import { os } from '@orpc/server'
import { DeleteDiskRequestSchema, DeleteDiskResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteDisk = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteDisk',
    description:
      '<p>Deletes the specified block storage disk. The disk must be in the <code>available</code> state (not attached to a Lightsail instance).</p> <note> <p>The disk may remain in the <code>deleting</code> state for several minutes.</p> </note> <p>The <code>delete disk</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDiskRequestSchema)
  .output(DeleteDiskResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
