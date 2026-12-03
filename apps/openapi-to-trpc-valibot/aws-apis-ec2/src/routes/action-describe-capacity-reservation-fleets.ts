import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CapacityReservationFleetIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCapacityReservationFleetsRouter = t.router({
  getActionDescribeCapacityReservationFleets: t.procedure
    .input(
      v.object({
        CapacityReservationFleetId: v.optional(
          v.array(v.intersect([CapacityReservationFleetIdSchema, v.any()])),
        ),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeCapacityReservationFleets'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCapacityReservationFleets: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeCapacityReservationFleets'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
