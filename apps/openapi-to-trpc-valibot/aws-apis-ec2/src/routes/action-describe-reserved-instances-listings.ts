import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedInstancesListingsRouter = t.router({
  getActionDescribeReservedInstancesListings: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        ReservedInstancesId: v.optional(v.string()),
        ReservedInstancesListingId: v.optional(v.string()),
        Action: v.literal('DescribeReservedInstancesListings'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedInstancesListings: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeReservedInstancesListings'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
