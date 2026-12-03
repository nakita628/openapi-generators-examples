import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListFlowDefinitionsResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

export const postXAmzTargetSageMakerListFlowDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListFlowDefinitions',
    description: 'Returns information about the flow definitions in your account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only flow definitions with a creation time greater than or equal to the specified timestamp.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only flow definitions that were created before the specified timestamp.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
        ),
      ),
    }),
  )
  .output(ListFlowDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
