import { os } from '@orpc/server'
import {
  SendWorkflowStepStateRequestSchema,
  SendWorkflowStepStateResponseSchema,
} from '../components'

export const postXAmzTargetTransferServiceSendWorkflowStepState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.SendWorkflowStepState',
    description:
      '<p>Sends a callback for asynchronous custom steps.</p> <p> The <code>ExecutionId</code>, <code>WorkflowId</code>, and <code>Token</code> are passed to the target resource during execution of a custom step of a workflow. You must include those with their callback as well as providing a status. </p>',
    successDescription: 'Success',
  })
  .input(SendWorkflowStepStateRequestSchema)
  .output(SendWorkflowStepStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
