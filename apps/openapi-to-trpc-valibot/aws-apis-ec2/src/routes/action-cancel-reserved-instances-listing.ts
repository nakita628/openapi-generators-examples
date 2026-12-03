import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCancelReservedInstancesListingRouter = t.router({
  getActionCancelReservedInstancesListing: t.procedure
    .input(
      v.object({
        ReservedInstancesListingId: v.string(),
        Action: v.literal('CancelReservedInstancesListing'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelReservedInstancesListing: t.procedure
    .input(
      v.object({
        Action: v.literal('CancelReservedInstancesListing'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
