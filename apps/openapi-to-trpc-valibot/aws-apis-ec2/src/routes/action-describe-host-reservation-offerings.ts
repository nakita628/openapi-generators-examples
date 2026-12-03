import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeHostReservationOfferingsRouter = t.router({
  getActionDescribeHostReservationOfferings: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxDuration: v.optional(v.pipe(v.number(), v.integer())),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(500))),
        MinDuration: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        OfferingId: v.optional(v.string()),
        Action: v.literal('DescribeHostReservationOfferings'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeHostReservationOfferings: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeHostReservationOfferings'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
