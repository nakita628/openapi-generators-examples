import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonStringOrStringArraySchema,
  InsightsCommonMetricTypeSchema,
  InsightsCommonTopQueriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const insightsRouter = t.router({
  getInsightsTopQueries: t.procedure
    .input(
      v.object({
        type: InsightsCommonMetricTypeSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(InsightsCommonTopQueriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
