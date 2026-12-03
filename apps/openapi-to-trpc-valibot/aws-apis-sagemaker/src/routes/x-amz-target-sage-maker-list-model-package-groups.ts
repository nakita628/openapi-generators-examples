import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreationTimeSchema,
  ListModelPackageGroupsOutputSchema,
  ModelPackageGroupSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelPackageGroupsRouter = t.router({
  postXAmzTargetSageMakerListModelPackageGroups: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model groups created after the specified time.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only model groups created before the specified time.',
              ),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the model group name. This filter returns only model groups whose name contains the specified string.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            ModelPackageGroupSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The field to sort results by. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order for results. The default is <code>Ascending</code>.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListModelPackageGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
