import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCancelCapacityReservationRouter = t.router({
  getActionCancelCapacityReservation: t.procedure
    .input(
      z.object({
        CapacityReservationId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CancelCapacityReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelCapacityReservation: t.procedure
    .input(
      z.object({
        Action: z.literal('CancelCapacityReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
