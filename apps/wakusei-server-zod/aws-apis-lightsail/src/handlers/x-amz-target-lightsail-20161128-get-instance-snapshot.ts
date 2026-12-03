import { os } from '@orpc/server'
import { GetInstanceSnapshotRequestSchema, GetInstanceSnapshotResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetInstanceSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot',
    description: 'Returns information about a specific instance snapshot.',
    successDescription: 'Success',
  })
  .input(GetInstanceSnapshotRequestSchema)
  .output(GetInstanceSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
