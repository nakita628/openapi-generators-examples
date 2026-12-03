import { os } from '@orpc/server'
import {
  ListApplicationSnapshotsRequestSchema,
  ListApplicationSnapshotsResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523ListApplicationSnapshots = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots',
    description: 'Lists information about the current application snapshots.',
    successDescription: 'Success',
  })
  .input(ListApplicationSnapshotsRequestSchema)
  .output(ListApplicationSnapshotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
