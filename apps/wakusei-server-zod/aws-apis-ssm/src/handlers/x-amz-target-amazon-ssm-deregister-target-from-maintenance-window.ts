import { os } from '@orpc/server'
import {
  DeregisterTargetFromMaintenanceWindowRequestSchema,
  DeregisterTargetFromMaintenanceWindowResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeregisterTargetFromMaintenanceWindow',
    description: 'Removes a target from a maintenance window.',
    successDescription: 'Success',
  })
  .input(DeregisterTargetFromMaintenanceWindowRequestSchema)
  .output(DeregisterTargetFromMaintenanceWindowResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
