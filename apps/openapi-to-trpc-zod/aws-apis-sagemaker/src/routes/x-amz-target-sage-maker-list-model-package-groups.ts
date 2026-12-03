import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model groups created after the specified time.',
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
                  'A filter that returns only model groups created before the specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the model group name. This filter returns only model groups whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ModelPackageGroupSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelPackageGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
