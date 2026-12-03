import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GlobalHealthReportIndicatorHealthStatusSchema,
  GlobalHealthReportIndicatorsSchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const healthReportRouter = t.router({
  getHealthReport: t.procedure
    .input(
      v.object({
        timeout: v.optional(TypesDurationSchema),
        verbose: v.optional(v.boolean(), true),
        size: v.optional(v.number(), 1000),
      }),
    )
    .output(
      v.object({
        cluster_name: v.string(),
        indicators: GlobalHealthReportIndicatorsSchema,
        status: v.optional(GlobalHealthReportIndicatorHealthStatusSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthReportFeature: t.procedure
    .input(
      v.object({
        feature: v.union([v.string(), v.array(v.string())]),
        timeout: v.optional(TypesDurationSchema),
        verbose: v.optional(v.boolean(), true),
        size: v.optional(v.number(), 1000),
      }),
    )
    .output(
      v.object({
        cluster_name: v.string(),
        indicators: GlobalHealthReportIndicatorsSchema,
        status: v.optional(GlobalHealthReportIndicatorHealthStatusSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
