import { os } from '@orpc/server'
import {
  RegisterTargetWithMaintenanceWindowRequestSchema,
  RegisterTargetWithMaintenanceWindowResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.RegisterTargetWithMaintenanceWindow',
    description: 'Registers a target with a maintenance window.',
    successDescription: 'Success',
  })
  .input(RegisterTargetWithMaintenanceWindowRequestSchema)
  .output(RegisterTargetWithMaintenanceWindowResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
