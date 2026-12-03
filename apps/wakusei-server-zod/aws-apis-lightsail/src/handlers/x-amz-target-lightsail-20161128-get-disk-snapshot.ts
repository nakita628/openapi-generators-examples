import { os } from '@orpc/server'
import { GetDiskSnapshotRequestSchema, GetDiskSnapshotResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetDiskSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot',
    description: 'Returns information about a specific block storage disk snapshot.',
    successDescription: 'Success',
  })
  .input(GetDiskSnapshotRequestSchema)
  .output(GetDiskSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
