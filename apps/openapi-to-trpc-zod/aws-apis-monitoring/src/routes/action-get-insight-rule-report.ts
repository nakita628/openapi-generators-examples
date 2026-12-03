import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InsightRuleMetricNameSchema } from '../components'

const t = initTRPC.create()

export const ActionGetInsightRuleReportRouter = t.router({
  getActionGetInsightRuleReport: t.procedure
    .input(
      z.object({
        RuleName: z
          .string()
          .regex(/[\x20-\x7E]+/)
          .min(1)
          .max(128),
        StartTime: z.iso.datetime({ offset: true }),
        EndTime: z.iso.datetime({ offset: true }),
        Period: z.int().min(1),
        MaxContributorCount: z.int().exactOptional(),
        Metrics: z.array(InsightRuleMetricNameSchema).exactOptional(),
        OrderBy: z
          .string()
          .regex(/[\x20-\x7E]+/)
          .min(1)
          .max(32)
          .exactOptional(),
        Action: z.literal('GetInsightRuleReport'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetInsightRuleReport: t.procedure
    .input(
      z.object({ Action: z.literal('GetInsightRuleReport'), Version: z.literal('2010-08-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
