import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetInsightEventsResultSchema } from '../components'

const t = initTRPC.create()

export const InsightEventsRouter = t.router({
  postInsightEvents: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InsightId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
            ),
          ),
          v.description(
            "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
          ),
        ),
      }),
    )
    .output(GetInsightEventsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
