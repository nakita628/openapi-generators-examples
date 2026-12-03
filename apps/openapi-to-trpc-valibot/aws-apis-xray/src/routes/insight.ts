import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetInsightResultSchema } from '../components'

const t = initTRPC.create()

export const InsightRouter = t.router({
  postInsight: t.procedure
    .input(
      v.object({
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
    .output(GetInsightResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
