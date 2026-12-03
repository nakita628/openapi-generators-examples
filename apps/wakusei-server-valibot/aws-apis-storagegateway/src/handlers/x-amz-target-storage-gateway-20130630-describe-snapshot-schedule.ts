import { os } from '@orpc/server'
import {
  DescribeSnapshotScheduleInputSchema,
  DescribeSnapshotScheduleOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeSnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule',
    description:
      'Describes the snapshot schedule for the specified gateway volume. The snapshot schedule information includes intervals at which snapshots are automatically initiated on the volume. This operation is only supported in the cached volume and stored volume types.',
    successDescription: 'Success',
  })
  .input(DescribeSnapshotScheduleInputSchema)
  .output(DescribeSnapshotScheduleOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
