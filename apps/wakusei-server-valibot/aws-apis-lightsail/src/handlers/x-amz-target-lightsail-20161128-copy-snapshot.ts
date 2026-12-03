import { os } from '@orpc/server'
import { CopySnapshotRequestSchema, CopySnapshotResultSchema } from '../components'

export const postXAmzTargetLightsail20161128CopySnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CopySnapshot',
    description:
      '<p>Copies a manual snapshot of an instance or disk as another manual snapshot, or copies an automatic snapshot of an instance or disk as a manual snapshot. This operation can also be used to copy a manual or automatic snapshot of an instance or a disk from one Amazon Web Services Region to another in Amazon Lightsail.</p> <p>When copying a <i>manual snapshot</i>, be sure to define the <code>source region</code>, <code>source snapshot name</code>, and <code>target snapshot name</code> parameters.</p> <p>When copying an <i>automatic snapshot</i>, be sure to define the <code>source region</code>, <code>source resource name</code>, <code>target snapshot name</code>, and either the <code>restore date</code> or the <code>use latest restorable auto snapshot</code> parameters.</p>',
    successDescription: 'Success',
  })
  .input(CopySnapshotRequestSchema)
  .output(CopySnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
