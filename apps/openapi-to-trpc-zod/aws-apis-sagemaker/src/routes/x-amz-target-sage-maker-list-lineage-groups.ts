import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListLineageGroupsResponseSchema,
  SortLineageGroupsBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListLineageGroupsRouter = t.router({
  postXAmzTargetSageMakerListLineageGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A timestamp to filter against lineage groups created after a certain point in time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A timestamp to filter against lineage groups created before a certain point in time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortLineageGroupsBySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLineageGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
