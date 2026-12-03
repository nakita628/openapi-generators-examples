import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ReservationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedInstancesRouter = t.router({
  getActionDescribeReservedInstances: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        OfferingClass: z.enum(['standard', 'convertible']).exactOptional(),
        ReservedInstancesId: z.array(z.intersection(ReservationIdSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        OfferingType: z
          .enum([
            'Heavy Utilization',
            'Medium Utilization',
            'Light Utilization',
            'No Upfront',
            'Partial Upfront',
            'All Upfront',
          ])
          .exactOptional(),
        Action: z.literal('DescribeReservedInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedInstances: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeReservedInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
