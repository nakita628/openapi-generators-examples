import { os } from '@orpc/server'
import {
  GetRelationalDatabaseSnapshotRequestSchema,
  GetRelationalDatabaseSnapshotResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot',
    description: 'Returns information about a specific database snapshot in Amazon Lightsail.',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseSnapshotRequestSchema)
  .output(GetRelationalDatabaseSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
