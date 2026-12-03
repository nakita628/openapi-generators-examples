import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      NameContains: z
        .intersection(
          FeatureGroupNameContainsSchema,
          z
            .any()
            .meta({
              description:
                'A string that partially matches one or more <code>FeatureGroup</code>s names. Filters <code>FeatureGroup</code>s by name. ',
            }),
        )
        .exactOptional(),
      FeatureGroupStatusEquals: z
        .intersection(
          FeatureGroupStatusSchema,
          z
            .any()
            .meta({
              description:
                'A <code>FeatureGroup</code> status. Filters by <code>FeatureGroup</code> status. ',
            }),
        )
        .exactOptional(),
      OfflineStoreStatusEquals: z
        .intersection(
          OfflineStoreStatusValueSchema,
          z
            .any()
            .meta({
              description:
                'An <code>OfflineStore</code> status. Filters by <code>OfflineStore</code> status. ',
            }),
        )
        .exactOptional(),
      CreationTimeAfter: z
        .intersection(
          CreationTimeSchema,
          z
            .any()
            .meta({
              description:
                'Use this parameter to search for <code>FeatureGroups</code>s created after a specific date and time.',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          CreationTimeSchema,
          z
            .any()
            .meta({
              description:
                'Use this parameter to search for <code>FeatureGroups</code>s created before a specific date and time.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          FeatureGroupSortOrderSchema,
          z.any().meta({ description: 'The order in which feature groups are listed.' }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          FeatureGroupSortBySchema,
          z.any().meta({ description: 'The value on which the feature group list is sorted.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFeatureGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
