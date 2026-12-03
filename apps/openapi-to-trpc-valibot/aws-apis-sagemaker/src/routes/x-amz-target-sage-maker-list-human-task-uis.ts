import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListHumanTaskUisResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListHumanTaskUisRouter = t.router({
  postXAmzTargetSageMakerListHumanTaskUis: t.procedure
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
                'A filter that returns only human task user interfaces with a creation time greater than or equal to the specified timestamp.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only human task user interfaces that were created before the specified timestamp.',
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
    .output(ListHumanTaskUisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
