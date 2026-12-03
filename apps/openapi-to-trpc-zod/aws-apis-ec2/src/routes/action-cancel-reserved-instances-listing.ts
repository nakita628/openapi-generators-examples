import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCancelReservedInstancesListingRouter = t.router({
  getActionCancelReservedInstancesListing: t.procedure
    .input(
      z.object({
        ReservedInstancesListingId: z.string(),
        Action: z.literal('CancelReservedInstancesListing'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelReservedInstancesListing: t.procedure
    .input(
      z.object({
        Action: z.literal('CancelReservedInstancesListing'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
