import { os } from '@orpc/server'
import {
  UpdateSnapshotScheduleInputSchema,
  UpdateSnapshotScheduleOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630UpdateSnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule',
    description:
      '<p>Updates a snapshot schedule configured for a gateway volume. This operation is only supported in the cached volume and stored volume gateway types.</p> <p>The default snapshot schedule for volume is once every 24 hours, starting at the creation time of the volume. You can use this API to change the snapshot schedule configured for the volume.</p> <p>In the request you must identify the gateway volume whose snapshot schedule you want to update, and the schedule information, including when you want the snapshot to begin on a day and the frequency (in hours) of snapshots.</p>',
    successDescription: 'Success',
  })
  .input(UpdateSnapshotScheduleInputSchema)
  .output(UpdateSnapshotScheduleOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
