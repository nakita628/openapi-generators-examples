import { os } from '@orpc/server'
import { GetMaintenanceWindowRequestSchema, GetMaintenanceWindowResultSchema } from '../components'

export const postXAmzTargetAmazonSSMGetMaintenanceWindow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindow',
    description: 'Retrieves a maintenance window.',
    successDescription: 'Success',
  })
  .input(GetMaintenanceWindowRequestSchema)
  .output(GetMaintenanceWindowResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
