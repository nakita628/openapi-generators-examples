import { os } from '@orpc/server'
import {
  SendPipelineExecutionStepFailureRequestSchema,
  SendPipelineExecutionStepFailureResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerSendPipelineExecutionStepFailure = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure',
    description:
      'Notifies the pipeline that the execution of a callback step failed, along with a message describing why. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS).',
    successDescription: 'Success',
  })
  .input(SendPipelineExecutionStepFailureRequestSchema)
  .output(SendPipelineExecutionStepFailureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
