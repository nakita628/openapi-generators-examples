import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAlertsResponseSchema } from '../components'

const t = initTRPC.create()

export const alertsResourceArnRouter = t.router({
  getAlertsResourceArn: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.string()),
        resourceArn: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAlertsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
