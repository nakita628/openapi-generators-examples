import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreationTimeSchema,
  FeatureGroupNameContainsSchema,
  FeatureGroupSortBySchema,
  FeatureGroupSortOrderSchema,
  FeatureGroupStatusSchema,
  ListFeatureGroupsResponseSchema,
  OfflineStoreStatusValueSchema,
} from '../components'

export const postXAmzTargetSageMakerListFeatureGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListFeatureGroups',
    description: 'List <code>FeatureGroup</code>s based on given filter and order.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'NameContains?': type(FeatureGroupNameContainsSchema).and(
        type('unknown').describe(
          'A string that partially matches one or more <code>FeatureGroup</code>s names. Filters <code>FeatureGroup</code>s by name. ',
        ),
      ),
      'FeatureGroupStatusEquals?': type(FeatureGroupStatusSchema).and(
        type('unknown').describe(
          'A <code>FeatureGroup</code> status. Filters by <code>FeatureGroup</code> status. ',
        ),
      ),
      'OfflineStoreStatusEquals?': type(OfflineStoreStatusValueSchema).and(
        type('unknown').describe(
          'An <code>OfflineStore</code> status. Filters by <code>OfflineStore</code> status. ',
        ),
      ),
      'CreationTimeAfter?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'Use this parameter to search for <code>FeatureGroups</code>s created after a specific date and time.',
        ),
      ),
      'CreationTimeBefore?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'Use this parameter to search for <code>FeatureGroups</code>s created before a specific date and time.',
        ),
      ),
      'SortOrder?': type(FeatureGroupSortOrderSchema).and(
        type('unknown').describe('The order in which feature groups are listed.'),
      ),
      'SortBy?': type(FeatureGroupSortBySchema).and(
        type('unknown').describe('The value on which the feature group list is sorted.'),
      ),
    }),
  )
  .output(ListFeatureGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
