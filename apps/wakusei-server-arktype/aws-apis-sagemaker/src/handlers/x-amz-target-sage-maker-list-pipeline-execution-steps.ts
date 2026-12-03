import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListPipelineExecutionStepsResponseSchema,
  PipelineExecutionArnSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetSageMakerListPipelineExecutionSteps = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListPipelineExecutionSteps',
    description: 'Gets a list of <code>PipeLineExecutionStep</code> objects.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'PipelineExecutionArn?': type(PipelineExecutionArnSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the pipeline execution.'),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The field by which to sort results. The default is <code>CreatedTime</code>.',
        ),
      ),
    }),
  )
  .output(ListPipelineExecutionStepsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
