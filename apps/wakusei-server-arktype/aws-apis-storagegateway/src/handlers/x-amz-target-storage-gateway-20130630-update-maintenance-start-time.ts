import { os } from '@orpc/server'
import {
  UpdateMaintenanceStartTimeInputSchema,
  UpdateMaintenanceStartTimeOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630UpdateMaintenanceStartTime = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime',
    description:
      "Updates a gateway's weekly maintenance start time information, including day and time of the week. The maintenance time is the time in your gateway's time zone.",
    successDescription: 'Success',
  })
  .input(UpdateMaintenanceStartTimeInputSchema)
  .output(UpdateMaintenanceStartTimeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
