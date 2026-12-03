import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetCapacityReservationUsageRouter = t.router({
  getActionGetCapacityReservationUsage: t.procedure
    .input(
      v.object({
        CapacityReservationId: v.string(),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetCapacityReservationUsage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCapacityReservationUsage: t.procedure
    .input(
      v.object({
        Action: v.literal('GetCapacityReservationUsage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
