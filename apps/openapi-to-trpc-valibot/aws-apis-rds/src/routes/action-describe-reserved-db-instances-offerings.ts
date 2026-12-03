import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedDBInstancesOfferingsRouter = t.router({
  getActionDescribeReservedDBInstancesOfferings: t.procedure
    .input(
      v.object({
        ReservedDBInstancesOfferingId: v.optional(v.string()),
        DBInstanceClass: v.optional(v.string()),
        Duration: v.optional(v.string()),
        ProductDescription: v.optional(v.string()),
        OfferingType: v.optional(v.string()),
        MultiAZ: v.optional(v.boolean()),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeReservedDBInstancesOfferings'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedDBInstancesOfferings: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeReservedDBInstancesOfferings'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
