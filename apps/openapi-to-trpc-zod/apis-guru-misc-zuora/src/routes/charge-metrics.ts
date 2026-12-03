import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChargeMetricsDiscountAllocationDetailResponseSchema } from '../components'

const t = initTRPC.create()

export const chargeMetricsRouter = t.router({
  getChargeMetricsDataChargeMetrics: t.procedure
    .input(
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }),
        toTimestamp: z.iso.datetime({ offset: true }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChargeMetricsDataChargeMetricsDiscountAllocationDetail: t.procedure
    .input(
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }),
        toTimestamp: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ChargeMetricsDiscountAllocationDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
