import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListPipelineExecutionsResponseSchema,
  PipelineNameOrArnSchema,
  SortOrderSchema,
  SortPipelineExecutionsBySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListPipelineExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListPipelineExecutions',
    description: 'Gets a list of the pipeline executions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      PipelineName: type(PipelineNameOrArnSchema).and(
        type('unknown').describe('The name of the pipeline.'),
      ),
      'CreatedAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns the pipeline executions that were created after a specified time.',
        ),
      ),
      'CreatedBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns the pipeline executions that were created before a specified time.',
        ),
      ),
      'SortBy?': type(SortPipelineExecutionsBySchema).and(
        type('unknown').describe(
          'The field by which to sort results. The default is <code>CreatedTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order for results.'),
      ),
    }),
  )
  .output(ListPipelineExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
