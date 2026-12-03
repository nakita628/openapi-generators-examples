import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GlobalHealthReportIndicatorHealthStatusSchema,
  GlobalHealthReportIndicatorsSchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const healthReportRouter = t.router({
  getHealthReport: t.procedure
    .input(
      z.object({
        timeout: TypesDurationSchema.exactOptional(),
        verbose: z.boolean().default(true).exactOptional(),
        size: z.number().default(1000).exactOptional(),
      }),
    )
    .output(
      z.object({
        cluster_name: z.string(),
        indicators: GlobalHealthReportIndicatorsSchema,
        status: GlobalHealthReportIndicatorHealthStatusSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthReportFeature: t.procedure
    .input(
      z.object({
        feature: z.xor([z.string(), z.array(z.string())]),
        timeout: TypesDurationSchema.exactOptional(),
        verbose: z.boolean().default(true).exactOptional(),
        size: z.number().default(1000).exactOptional(),
      }),
    )
    .output(
      z.object({
        cluster_name: z.string(),
        indicators: GlobalHealthReportIndicatorsSchema,
        status: GlobalHealthReportIndicatorHealthStatusSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
