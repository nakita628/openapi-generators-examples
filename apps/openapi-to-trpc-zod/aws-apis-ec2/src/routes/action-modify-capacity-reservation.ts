import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyCapacityReservationRouter = t.router({
  getActionModifyCapacityReservation: t.procedure
    .input(
      z.object({
        CapacityReservationId: z.string(),
        InstanceCount: z.int().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        EndDateType: z.enum(['unlimited', 'limited']).exactOptional(),
        Accept: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        AdditionalInfo: z.string().exactOptional(),
        Action: z.literal('ModifyCapacityReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCapacityReservation: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyCapacityReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
