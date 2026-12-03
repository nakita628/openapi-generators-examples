import { os } from '@orpc/server'
import { GetDiskSnapshotsRequestSchema, GetDiskSnapshotsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetDiskSnapshots = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots',
    description:
      'Returns information about all block storage disk snapshots in your AWS account and region.',
    successDescription: 'Success',
  })
  .input(GetDiskSnapshotsRequestSchema)
  .output(GetDiskSnapshotsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
