import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyCapacityReservationFleetRouter = t.router({
  getActionModifyCapacityReservationFleet: t.procedure
    .input(
      z.object({
        CapacityReservationFleetId: z.string(),
        TotalTargetCapacity: z.int().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        RemoveEndDate: z.boolean().exactOptional(),
        Action: z.literal('ModifyCapacityReservationFleet'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCapacityReservationFleet: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyCapacityReservationFleet'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
