import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListExperimentsResponseSchema,
  SortExperimentsBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListExperiments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListExperiments',
    description:
      'Lists all the experiments in your account. The list can be filtered to show only experiments that were created in a specific time range. The list can be sorted by experiment name or creation time.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreatedAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only experiments created after the specified time.',
        ),
      ),
      'CreatedBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only experiments created before the specified time.',
        ),
      ),
      'SortBy?': type(SortExperimentsBySchema).and(
        type('unknown').describe(
          'The property used to sort results. The default value is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
      ),
    }),
  )
  .output(ListExperimentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
