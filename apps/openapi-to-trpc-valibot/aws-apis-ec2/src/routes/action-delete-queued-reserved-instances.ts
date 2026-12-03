import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReservationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteQueuedReservedInstancesRouter = t.router({
  getActionDeleteQueuedReservedInstances: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ReservedInstancesId: v.pipe(
          v.array(v.intersect([ReservationIdSchema, v.any()])),
          v.minLength(1),
          v.maxLength(100),
        ),
        Action: v.literal('DeleteQueuedReservedInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteQueuedReservedInstances: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteQueuedReservedInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
