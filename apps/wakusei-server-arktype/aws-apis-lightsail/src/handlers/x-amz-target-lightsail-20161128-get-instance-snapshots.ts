import { os } from '@orpc/server'
import { GetInstanceSnapshotsRequestSchema, GetInstanceSnapshotsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetInstanceSnapshots = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots',
    description: "Returns all instance snapshots for the user's account.",
    successDescription: 'Success',
  })
  .input(GetInstanceSnapshotsRequestSchema)
  .output(GetInstanceSnapshotsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
