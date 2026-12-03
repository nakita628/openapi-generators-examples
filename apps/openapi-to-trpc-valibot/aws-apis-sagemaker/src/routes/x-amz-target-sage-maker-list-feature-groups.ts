import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetSageMakerListFeatureGroupsRouter = t.router({
  postXAmzTargetSageMakerListFeatureGroups: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          NameContains: v.intersect([
            FeatureGroupNameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string that partially matches one or more <code>FeatureGroup</code>s names. Filters <code>FeatureGroup</code>s by name. ',
              ),
            ),
          ]),
          FeatureGroupStatusEquals: v.intersect([
            FeatureGroupStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'A <code>FeatureGroup</code> status. Filters by <code>FeatureGroup</code> status. ',
              ),
            ),
          ]),
          OfflineStoreStatusEquals: v.intersect([
            OfflineStoreStatusValueSchema,
            v.pipe(
              v.any(),
              v.description(
                'An <code>OfflineStore</code> status. Filters by <code>OfflineStore</code> status. ',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Use this parameter to search for <code>FeatureGroups</code>s created after a specific date and time.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Use this parameter to search for <code>FeatureGroups</code>s created before a specific date and time.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            FeatureGroupSortOrderSchema,
            v.pipe(v.any(), v.description('The order in which feature groups are listed.')),
          ]),
          SortBy: v.intersect([
            FeatureGroupSortBySchema,
            v.pipe(v.any(), v.description('The value on which the feature group list is sorted.')),
          ]),
        }),
      ),
    )
    .output(ListFeatureGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
