import { os } from '@orpc/server'
import {
  CreateInstanceSnapshotRequestSchema,
  CreateInstanceSnapshotResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateInstanceSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot',
    description:
      '<p>Creates a snapshot of a specific virtual private server, or <i>instance</i>. You can use a snapshot to create a new instance that is based on that snapshot.</p> <p>The <code>create instance snapshot</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateInstanceSnapshotRequestSchema)
  .output(CreateInstanceSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
