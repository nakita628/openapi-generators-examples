import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCancelCapacityReservationRouter = t.router({
  getActionCancelCapacityReservation: t.procedure
    .input(
      v.object({
        CapacityReservationId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CancelCapacityReservation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelCapacityReservation: t.procedure
    .input(
      v.object({
        Action: v.literal('CancelCapacityReservation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
