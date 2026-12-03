import { os } from '@orpc/server'
import {
  DeleteMaintenanceWindowRequestSchema,
  DeleteMaintenanceWindowResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDeleteMaintenanceWindow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeleteMaintenanceWindow',
    description: 'Deletes a maintenance window.',
    successDescription: 'Success',
  })
  .input(DeleteMaintenanceWindowRequestSchema)
  .output(DeleteMaintenanceWindowResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
