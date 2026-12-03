import { os } from '@orpc/server'
import {
  CreateDiskFromSnapshotRequestSchema,
  CreateDiskFromSnapshotResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateDiskFromSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot',
    description:
      '<p>Creates a block storage disk from a manual or automatic snapshot of a disk. The resulting disk can be attached to an Amazon Lightsail instance in the same Availability Zone (e.g., <code>us-east-2a</code>).</p> <p>The <code>create disk from snapshot</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>disk snapshot name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateDiskFromSnapshotRequestSchema)
  .output(CreateDiskFromSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
