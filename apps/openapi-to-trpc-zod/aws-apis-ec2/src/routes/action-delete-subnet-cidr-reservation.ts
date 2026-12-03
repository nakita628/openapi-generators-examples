import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteSubnetCidrReservationRouter = t.router({
  getActionDeleteSubnetCidrReservation: t.procedure
    .input(
      z.object({
        SubnetCidrReservationId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteSubnetCidrReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSubnetCidrReservation: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteSubnetCidrReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
