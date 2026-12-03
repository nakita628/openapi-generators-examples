import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InsightRuleMetricNameSchema } from '../components'

const t = initTRPC.create()

export const ActionGetInsightRuleReportRouter = t.router({
  getActionGetInsightRuleReport: t.procedure
    .input(
      v.object({
        RuleName: v.pipe(
          v.string(),
          v.regex(/[\x20-\x7E]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        StartTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        EndTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Period: v.pipe(v.number(), v.integer(), v.minValue(1)),
        MaxContributorCount: v.optional(v.pipe(v.number(), v.integer())),
        Metrics: v.optional(v.array(InsightRuleMetricNameSchema)),
        OrderBy: v.optional(
          v.pipe(v.string(), v.regex(/[\x20-\x7E]+/), v.minCodePoints(1), v.maxCodePoints(32)),
        ),
        Action: v.literal('GetInsightRuleReport'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetInsightRuleReport: t.procedure
    .input(
      v.object({ Action: v.literal('GetInsightRuleReport'), Version: v.literal('2010-08-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
