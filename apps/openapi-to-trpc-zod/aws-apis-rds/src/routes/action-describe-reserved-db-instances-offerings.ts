import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedDBInstancesOfferingsRouter = t.router({
  getActionDescribeReservedDBInstancesOfferings: t.procedure
    .input(
      z.object({
        ReservedDBInstancesOfferingId: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        Duration: z.string().exactOptional(),
        ProductDescription: z.string().exactOptional(),
        OfferingType: z.string().exactOptional(),
        MultiAZ: z.boolean().exactOptional(),
        Filters: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedDBInstancesOfferings'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedDBInstancesOfferings: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedDBInstancesOfferings'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
