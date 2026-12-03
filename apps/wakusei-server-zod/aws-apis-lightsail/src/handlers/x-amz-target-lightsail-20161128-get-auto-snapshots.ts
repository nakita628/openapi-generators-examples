import { os } from '@orpc/server'
import { GetAutoSnapshotsRequestSchema, GetAutoSnapshotsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetAutoSnapshots = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots',
    description:
      'Returns the available automatic snapshots for an instance or disk. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
    successDescription: 'Success',
  })
  .input(GetAutoSnapshotsRequestSchema)
  .output(GetAutoSnapshotsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
