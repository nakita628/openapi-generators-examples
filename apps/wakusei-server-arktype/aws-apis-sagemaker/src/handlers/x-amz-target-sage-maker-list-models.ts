import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListModelsOutputSchema,
  ModelNameContainsSchema,
  ModelSortKeySchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListModels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModels',
    description: 'Lists models created with the <code>CreateModel</code> API.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SortBy?': type(ModelSortKeySchema).and(
        type('unknown').describe(
          'Sorts the list of results. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(OrderKeySchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Descending</code>.',
        ),
      ),
      'NameContains?': type(ModelNameContainsSchema).and(
        type('unknown').describe(
          'A string in the model name. This filter returns only models whose name contains the specified string.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only models created before the specified time (timestamp).',
        ),
      ),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only models with a creation time greater than or equal to the specified time (timestamp).',
        ),
      ),
    }),
  )
  .output(ListModelsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
