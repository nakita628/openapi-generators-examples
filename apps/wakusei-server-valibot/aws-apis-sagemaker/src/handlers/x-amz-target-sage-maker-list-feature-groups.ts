import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      NameContains: v.optional(
        v.intersect([
          FeatureGroupNameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string that partially matches one or more <code>FeatureGroup</code>s names. Filters <code>FeatureGroup</code>s by name. ',
            ),
          ),
        ]),
      ),
      FeatureGroupStatusEquals: v.optional(
        v.intersect([
          FeatureGroupStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>FeatureGroup</code> status. Filters by <code>FeatureGroup</code> status. ',
            ),
          ),
        ]),
      ),
      OfflineStoreStatusEquals: v.optional(
        v.intersect([
          OfflineStoreStatusValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'An <code>OfflineStore</code> status. Filters by <code>OfflineStore</code> status. ',
            ),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use this parameter to search for <code>FeatureGroups</code>s created after a specific date and time.',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use this parameter to search for <code>FeatureGroups</code>s created before a specific date and time.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          FeatureGroupSortOrderSchema,
          v.pipe(v.any(), v.description('The order in which feature groups are listed.')),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          FeatureGroupSortBySchema,
          v.pipe(v.any(), v.description('The value on which the feature group list is sorted.')),
        ]),
      ),
    }),
  )
  .output(ListFeatureGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
