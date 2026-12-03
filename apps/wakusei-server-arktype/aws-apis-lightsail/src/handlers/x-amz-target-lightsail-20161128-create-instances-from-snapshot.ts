import { os } from '@orpc/server'
import {
  CreateInstancesFromSnapshotRequestSchema,
  CreateInstancesFromSnapshotResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateInstancesFromSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot',
    description:
      '<p>Creates one or more new instances from a manual or automatic snapshot of an instance.</p> <p>The <code>create instances from snapshot</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>instance snapshot name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateInstancesFromSnapshotRequestSchema)
  .output(CreateInstancesFromSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
