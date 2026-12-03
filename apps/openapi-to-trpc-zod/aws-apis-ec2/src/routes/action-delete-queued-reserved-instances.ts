import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReservationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteQueuedReservedInstancesRouter = t.router({
  getActionDeleteQueuedReservedInstances: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ReservedInstancesId: z.array(z.intersection(ReservationIdSchema, z.any())).min(1).max(100),
        Action: z.literal('DeleteQueuedReservedInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteQueuedReservedInstances: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteQueuedReservedInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
