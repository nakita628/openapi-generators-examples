import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReservationIdSchema, ReservedInstancesConfigurationSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyReservedInstancesRouter = t.router({
  getActionModifyReservedInstances: t.procedure
    .input(
      v.object({
        ReservedInstancesId: v.array(v.intersect([ReservationIdSchema, v.any()])),
        ClientToken: v.optional(v.string()),
        ReservedInstancesConfigurationSetItemType: v.array(
          v.intersect([ReservedInstancesConfigurationSchema, v.any()]),
        ),
        Action: v.literal('ModifyReservedInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReservedInstances: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyReservedInstances'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
