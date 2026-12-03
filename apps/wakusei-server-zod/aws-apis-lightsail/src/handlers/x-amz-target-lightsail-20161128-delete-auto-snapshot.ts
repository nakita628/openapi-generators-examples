import { os } from '@orpc/server'
import { DeleteAutoSnapshotRequestSchema, DeleteAutoSnapshotResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteAutoSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot',
    description:
      'Deletes an automatic snapshot of an instance or disk. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
    successDescription: 'Success',
  })
  .input(DeleteAutoSnapshotRequestSchema)
  .output(DeleteAutoSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
