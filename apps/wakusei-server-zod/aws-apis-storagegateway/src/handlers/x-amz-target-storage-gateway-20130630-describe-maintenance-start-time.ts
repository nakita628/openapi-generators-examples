import { os } from '@orpc/server'
import {
  DescribeMaintenanceStartTimeInputSchema,
  DescribeMaintenanceStartTimeOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeMaintenanceStartTime = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime',
    description:
      "Returns your gateway's weekly maintenance start time including the day and time of the week. Note that values are in terms of the gateway's time zone.",
    successDescription: 'Success',
  })
  .input(DescribeMaintenanceStartTimeInputSchema)
  .output(DescribeMaintenanceStartTimeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
