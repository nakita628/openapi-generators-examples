import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReservationIdSchema, ReservedInstancesConfigurationSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyReservedInstancesRouter = t.router({
  getActionModifyReservedInstances: t.procedure
    .input(
      z.object({
        ReservedInstancesId: z.array(z.intersection(ReservationIdSchema, z.any())),
        ClientToken: z.string().exactOptional(),
        ReservedInstancesConfigurationSetItemType: z.array(
          z.intersection(ReservedInstancesConfigurationSchema, z.any()),
        ),
        Action: z.literal('ModifyReservedInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReservedInstances: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyReservedInstances'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
