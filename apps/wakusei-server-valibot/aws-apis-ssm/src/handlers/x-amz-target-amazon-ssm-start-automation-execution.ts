import { os } from '@orpc/server'
import {
  StartAutomationExecutionRequestSchema,
  StartAutomationExecutionResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMStartAutomationExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.StartAutomationExecution',
    description: 'Initiates execution of an Automation runbook.',
    successDescription: 'Success',
  })
  .input(StartAutomationExecutionRequestSchema)
  .output(StartAutomationExecutionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
