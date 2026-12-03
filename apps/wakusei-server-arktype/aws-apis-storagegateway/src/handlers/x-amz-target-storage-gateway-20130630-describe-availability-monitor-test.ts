import { os } from '@orpc/server'
import {
  DescribeAvailabilityMonitorTestInputSchema,
  DescribeAvailabilityMonitorTestOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest',
    description:
      "Returns information about the most recent high availability monitoring test that was performed on the host in a cluster. If a test isn't performed, the status and start time in the response would be null.",
    successDescription: 'Success',
  })
  .input(DescribeAvailabilityMonitorTestInputSchema)
  .output(DescribeAvailabilityMonitorTestOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
