import { os } from '@orpc/server'
import {
  DeleteApplicationSnapshotRequestSchema,
  DeleteApplicationSnapshotResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot',
    description: 'Deletes a snapshot of application state.',
    successDescription: 'Success',
  })
  .input(DeleteApplicationSnapshotRequestSchema)
  .output(DeleteApplicationSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
