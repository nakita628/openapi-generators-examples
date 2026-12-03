import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreatedAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A timestamp to filter against lineage groups created after a certain point in time.',
              ),
            ),
          ]),
          CreatedBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A timestamp to filter against lineage groups created before a certain point in time.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SortLineageGroupsBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order for the results. The default is <code>Ascending</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListLineageGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
