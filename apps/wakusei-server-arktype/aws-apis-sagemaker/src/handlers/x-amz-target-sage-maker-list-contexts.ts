import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListContextsResponseSchema,
  SortContextsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String256Schema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListContexts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListContexts',
    description: 'Lists the contexts in your account and their properties.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SourceUri?': type(SourceUriSchema).and(
        type('unknown').describe(
          'A filter that returns only contexts with the specified source URI.',
        ),
      ),
      'ContextType?': type(String256Schema).and(
        type('unknown').describe('A filter that returns only contexts of the specified type.'),
      ),
      'CreatedAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only contexts created on or after the specified time.',
        ),
      ),
      'CreatedBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only contexts created on or before the specified time.',
        ),
      ),
      'SortBy?': type(SortContextsBySchema).and(
        type('unknown').describe(
          'The property used to sort results. The default value is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
      ),
    }),
  )
  .output(ListContextsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
