import { os } from '@orpc/server'
import {
  CancelMaintenanceWindowExecutionRequestSchema,
  CancelMaintenanceWindowExecutionResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMCancelMaintenanceWindowExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.CancelMaintenanceWindowExecution',
    description:
      "Stops a maintenance window execution that is already in progress and cancels any tasks in the window that haven't already starting running. Tasks already in progress will continue to completion.",
    successDescription: 'Success',
  })
  .input(CancelMaintenanceWindowExecutionRequestSchema)
  .output(CancelMaintenanceWindowExecutionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
