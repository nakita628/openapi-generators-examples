import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ReservationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedInstancesRouter = t.router({
  getActionDescribeReservedInstances: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        OfferingClass: v.optional(v.picklist(['standard', 'convertible'])),
        ReservedInstancesId: v.optional(v.array(v.intersect([ReservationIdSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        OfferingType: v.optional(
          v.picklist([
            'Heavy Utilization',
            'Medium Utilization',
            'Light Utilization',
            'No Upfront',
            'Partial Upfront',
            'All Upfront',
          ]),
        ),
        Action: v.literal('DescribeReservedInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedInstances: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeReservedInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
