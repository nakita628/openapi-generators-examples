import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EndpointNameContainsSchema,
  EndpointSortKeySchema,
  EndpointStatusSchema,
  ListEndpointsOutputSchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListEndpoints',
    description: 'Lists endpoints.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SortBy?': type(EndpointSortKeySchema).and(
        type('unknown').describe(
          'Sorts the list of results. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(OrderKeySchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Descending</code>.',
        ),
      ),
      'NameContains?': type(EndpointNameContainsSchema).and(
        type('unknown').describe(
          'A string in endpoint names. This filter returns only endpoints whose name contains the specified string.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only endpoints that were created before the specified time (timestamp).',
        ),
      ),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only endpoints with a creation time greater than or equal to the specified time (timestamp).',
        ),
      ),
      'LastModifiedTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          ' A filter that returns only endpoints that were modified before the specified timestamp. ',
        ),
      ),
      'LastModifiedTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          ' A filter that returns only endpoints that were modified after the specified timestamp. ',
        ),
      ),
      'StatusEquals?': type(EndpointStatusSchema).and(
        type('unknown').describe(
          ' A filter that returns only endpoints with the specified status.',
        ),
      ),
    }),
  )
  .output(ListEndpointsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
