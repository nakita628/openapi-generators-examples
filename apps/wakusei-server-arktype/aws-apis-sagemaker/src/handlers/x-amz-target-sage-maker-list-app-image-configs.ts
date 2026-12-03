import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AppImageConfigNameSchema,
  AppImageConfigSortKeySchema,
  ListAppImageConfigsResponseSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListAppImageConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListAppImageConfigs',
    description:
      'Lists the AppImageConfigs in your account and their properties. The list can be filtered by creation time or modified time, and whether the AppImageConfig name contains a specified string.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'NameContains?': type(AppImageConfigNameSchema).and(
        type('unknown').describe(
          'A filter that returns only AppImageConfigs whose name contains the specified string.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only AppImageConfigs created on or before the specified time.',
        ),
      ),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only AppImageConfigs created on or after the specified time.',
        ),
      ),
      'ModifiedTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only AppImageConfigs modified on or before the specified time.',
        ),
      ),
      'ModifiedTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only AppImageConfigs modified on or after the specified time.',
        ),
      ),
      'SortBy?': type(AppImageConfigSortKeySchema).and(
        type('unknown').describe(
          'The property used to sort results. The default value is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
      ),
    }),
  )
  .output(ListAppImageConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
