import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedInstancesListingsRouter = t.router({
  getActionDescribeReservedInstancesListings: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        ReservedInstancesId: z.string().exactOptional(),
        ReservedInstancesListingId: z.string().exactOptional(),
        Action: z.literal('DescribeReservedInstancesListings'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedInstancesListings: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeReservedInstancesListings'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
