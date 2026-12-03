import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetSubnetCidrReservationsRouter = t.router({
  getActionGetSubnetCidrReservations: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        SubnetId: v.string(),
        DryRun: v.optional(v.boolean()),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        Action: v.literal('GetSubnetCidrReservations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSubnetCidrReservations: t.procedure
    .input(
      v.object({
        Action: v.literal('GetSubnetCidrReservations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
