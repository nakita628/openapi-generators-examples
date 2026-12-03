import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListFlowDefinitionsResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListFlowDefinitionsRouter = t.router({
  postXAmzTargetSageMakerListFlowDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only flow definitions with a creation time greater than or equal to the specified timestamp.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only flow definitions that were created before the specified timestamp.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListFlowDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
