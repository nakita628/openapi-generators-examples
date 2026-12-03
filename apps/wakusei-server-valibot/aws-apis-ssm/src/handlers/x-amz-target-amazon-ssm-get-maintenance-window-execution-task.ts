import { os } from '@orpc/server'
import {
  GetMaintenanceWindowExecutionTaskRequestSchema,
  GetMaintenanceWindowExecutionTaskResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTask',
    description:
      'Retrieves the details about a specific task run as part of a maintenance window execution.',
    successDescription: 'Success',
  })
  .input(GetMaintenanceWindowExecutionTaskRequestSchema)
  .output(GetMaintenanceWindowExecutionTaskResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
