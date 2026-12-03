import { os } from '@orpc/server'
import {
  GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
  GetMaintenanceWindowExecutionTaskInvocationResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
    description: 'Retrieves information about a specific task running on a specific target.',
    successDescription: 'Success',
  })
  .input(GetMaintenanceWindowExecutionTaskInvocationRequestSchema)
  .output(GetMaintenanceWindowExecutionTaskInvocationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
