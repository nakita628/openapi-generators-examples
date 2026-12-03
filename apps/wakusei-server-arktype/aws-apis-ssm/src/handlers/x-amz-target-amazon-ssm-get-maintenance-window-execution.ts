import { os } from '@orpc/server'
import {
  GetMaintenanceWindowExecutionRequestSchema,
  GetMaintenanceWindowExecutionResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecution',
    description: 'Retrieves details about a specific a maintenance window execution.',
    successDescription: 'Success',
  })
  .input(GetMaintenanceWindowExecutionRequestSchema)
  .output(GetMaintenanceWindowExecutionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
