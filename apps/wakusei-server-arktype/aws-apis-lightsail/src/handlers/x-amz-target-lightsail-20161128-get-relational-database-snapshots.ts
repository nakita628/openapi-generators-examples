import { os } from '@orpc/server'
import {
  GetRelationalDatabaseSnapshotsRequestSchema,
  GetRelationalDatabaseSnapshotsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshots = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots',
    description: 'Returns information about all of your database snapshots in Amazon Lightsail.',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseSnapshotsRequestSchema)
  .output(GetRelationalDatabaseSnapshotsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
