import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAnomalousLogGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const listLogAnomaliesRouter = t.router({
  postListLogAnomalies: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InsightId: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(' The ID of the insight containing the log groups. '),
        ),
      }),
    )
    .output(ListAnomalousLogGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
