import { os } from '@orpc/server'
import {
  DeregisterTaskFromMaintenanceWindowRequestSchema,
  DeregisterTaskFromMaintenanceWindowResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeregisterTaskFromMaintenanceWindow',
    description: 'Removes a task from a maintenance window.',
    successDescription: 'Success',
  })
  .input(DeregisterTaskFromMaintenanceWindowRequestSchema)
  .output(DeregisterTaskFromMaintenanceWindowResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
