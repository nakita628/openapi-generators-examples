import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListPipelineParametersForExecutionResponseSchema,
  PipelineExecutionArnSchema,
} from '../components'

export const postXAmzTargetSageMakerListPipelineParametersForExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
    description: 'Gets a list of parameters for a pipeline execution.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      PipelineExecutionArn: type(PipelineExecutionArnSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the pipeline execution.'),
      ),
    }),
  )
  .output(ListPipelineParametersForExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
