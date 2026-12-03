import { os } from '@orpc/server'
import {
  RegisterTaskWithMaintenanceWindowRequestSchema,
  RegisterTaskWithMaintenanceWindowResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.RegisterTaskWithMaintenanceWindow',
    description: 'Adds a new task to a maintenance window.',
    successDescription: 'Success',
  })
  .input(RegisterTaskWithMaintenanceWindowRequestSchema)
  .output(RegisterTaskWithMaintenanceWindowResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
