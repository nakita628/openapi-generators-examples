import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CapacityReservationFleetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCancelCapacityReservationFleetsRouter = t.router({
  getActionCancelCapacityReservationFleets: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        CapacityReservationFleetId: v.array(
          v.intersect([CapacityReservationFleetIdSchema, v.any()]),
        ),
        Action: v.literal('CancelCapacityReservationFleets'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelCapacityReservationFleets: t.procedure
    .input(
      v.object({
        Action: v.literal('CancelCapacityReservationFleets'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
