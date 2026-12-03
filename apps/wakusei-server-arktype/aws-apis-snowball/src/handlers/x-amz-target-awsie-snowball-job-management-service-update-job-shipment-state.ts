import { os } from '@orpc/server'
import {
  UpdateJobShipmentStateRequestSchema,
  UpdateJobShipmentStateResultSchema,
} from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    description: 'Updates the state when a shipment state changes to a different state.',
    successDescription: 'Success',
  })
  .input(UpdateJobShipmentStateRequestSchema)
  .output(UpdateJobShipmentStateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
