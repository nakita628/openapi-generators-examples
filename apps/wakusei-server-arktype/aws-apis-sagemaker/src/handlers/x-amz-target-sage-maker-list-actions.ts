import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListActionsResponseSchema,
  SortActionsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String256Schema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListActions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListActions',
    description: 'Lists the actions in your account and their properties.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SourceUri?': type(SourceUriSchema).and(
        type('unknown').describe(
          'A filter that returns only actions with the specified source URI.',
        ),
      ),
      'ActionType?': type(String256Schema).and(
        type('unknown').describe('A filter that returns only actions of the specified type.'),
      ),
      'CreatedAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only actions created on or after the specified time.',
        ),
      ),
      'CreatedBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only actions created on or before the specified time.',
        ),
      ),
      'SortBy?': type(SortActionsBySchema).and(
        type('unknown').describe(
          'The property used to sort results. The default value is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
      ),
    }),
  )
  .output(ListActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
