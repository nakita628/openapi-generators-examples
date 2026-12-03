import { os } from '@orpc/server'
import {
  DeleteInstanceSnapshotRequestSchema,
  DeleteInstanceSnapshotResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128DeleteInstanceSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot',
    description:
      '<p>Deletes a specific snapshot of a virtual private server (or <i>instance</i>).</p> <p>The <code>delete instance snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance snapshot name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteInstanceSnapshotRequestSchema)
  .output(DeleteInstanceSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
