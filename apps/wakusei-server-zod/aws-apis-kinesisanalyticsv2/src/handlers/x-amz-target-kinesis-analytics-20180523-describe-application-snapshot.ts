import { os } from '@orpc/server'
import {
  DescribeApplicationSnapshotRequestSchema,
  DescribeApplicationSnapshotResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot',
    description: 'Returns information about a snapshot of application state data.',
    successDescription: 'Success',
  })
  .input(DescribeApplicationSnapshotRequestSchema)
  .output(DescribeApplicationSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
