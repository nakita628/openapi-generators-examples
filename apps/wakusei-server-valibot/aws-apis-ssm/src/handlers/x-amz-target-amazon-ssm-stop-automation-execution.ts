import { os } from '@orpc/server'
import {
  StopAutomationExecutionRequestSchema,
  StopAutomationExecutionResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMStopAutomationExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.StopAutomationExecution',
    description: 'Stop an Automation that is currently running.',
    successDescription: 'Success',
  })
  .input(StopAutomationExecutionRequestSchema)
  .output(StopAutomationExecutionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
