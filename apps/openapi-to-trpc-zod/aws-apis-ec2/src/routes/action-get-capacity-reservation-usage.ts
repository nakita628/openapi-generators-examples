import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetCapacityReservationUsageRouter = t.router({
  getActionGetCapacityReservationUsage: t.procedure
    .input(
      z.object({
        CapacityReservationId: z.string(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(1000).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetCapacityReservationUsage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCapacityReservationUsage: t.procedure
    .input(
      z.object({
        Action: z.literal('GetCapacityReservationUsage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
