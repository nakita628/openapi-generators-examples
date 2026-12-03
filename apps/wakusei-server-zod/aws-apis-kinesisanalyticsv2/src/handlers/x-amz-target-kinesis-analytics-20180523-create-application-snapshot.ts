import { os } from '@orpc/server'
import {
  CreateApplicationSnapshotRequestSchema,
  CreateApplicationSnapshotResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot',
    description: "Creates a snapshot of the application's state data.",
    successDescription: 'Success',
  })
  .input(CreateApplicationSnapshotRequestSchema)
  .output(CreateApplicationSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
