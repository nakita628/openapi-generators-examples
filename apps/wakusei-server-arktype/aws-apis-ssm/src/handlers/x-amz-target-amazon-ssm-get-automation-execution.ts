import { os } from '@orpc/server'
import {
  GetAutomationExecutionRequestSchema,
  GetAutomationExecutionResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetAutomationExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetAutomationExecution',
    description: 'Get detailed information about a particular Automation execution.',
    successDescription: 'Success',
  })
  .input(GetAutomationExecutionRequestSchema)
  .output(GetAutomationExecutionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
