import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CapacityReservationFleetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCancelCapacityReservationFleetsRouter = t.router({
  getActionCancelCapacityReservationFleets: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        CapacityReservationFleetId: z.array(
          z.intersection(CapacityReservationFleetIdSchema, z.any()),
        ),
        Action: z.literal('CancelCapacityReservationFleets'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelCapacityReservationFleets: t.procedure
    .input(
      z.object({
        Action: z.literal('CancelCapacityReservationFleets'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
