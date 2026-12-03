import { os } from '@orpc/server'
import {
  StartAvailabilityMonitorTestInputSchema,
  StartAvailabilityMonitorTestOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630StartAvailabilityMonitorTest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest',
    description:
      "<p>Start a test that verifies that the specified gateway is configured for High Availability monitoring in your host environment. This request only initiates the test and that a successful response only indicates that the test was started. It doesn't indicate that the test passed. For the status of the test, invoke the <code>DescribeAvailabilityMonitorTest</code> API.</p> <note> <p>Starting this test will cause your gateway to go offline for a brief period.</p> </note>",
    successDescription: 'Success',
  })
  .input(StartAvailabilityMonitorTestInputSchema)
  .output(StartAvailabilityMonitorTestOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
