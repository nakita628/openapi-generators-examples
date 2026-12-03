import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AlgorithmSortBySchema,
  CreationTimeSchema,
  ListAlgorithmsOutputSchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetSageMakerListAlgorithms = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListAlgorithms',
    description: 'Lists the machine learning algorithms that have been created.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only algorithms created after the specified time (timestamp).',
        ),
      ),
      'CreationTimeBefore?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only algorithms created before the specified time (timestamp).',
        ),
      ),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe(
          'A string in the algorithm name. This filter returns only algorithms whose name contains the specified string.',
        ),
      ),
      'SortBy?': type(AlgorithmSortBySchema).and(
        type('unknown').describe(
          'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order for the results. The default is <code>Ascending</code>.',
        ),
      ),
    }),
  )
  .output(ListAlgorithmsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
