import { os } from '@orpc/server'
import {
  SendPipelineExecutionStepSuccessRequestSchema,
  SendPipelineExecutionStepSuccessResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerSendPipelineExecutionStepSuccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess',
    description:
      "Notifies the pipeline that the execution of a callback step succeeded and provides a list of the step's output parameters. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS).",
    successDescription: 'Success',
  })
  .input(SendPipelineExecutionStepSuccessRequestSchema)
  .output(SendPipelineExecutionStepSuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
