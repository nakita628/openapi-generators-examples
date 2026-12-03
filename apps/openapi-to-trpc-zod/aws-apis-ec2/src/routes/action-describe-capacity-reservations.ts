import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CapacityReservationIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCapacityReservationsRouter = t.router({
  getActionDescribeCapacityReservations: t.procedure
    .input(
      z.object({
        CapacityReservationId: z
          .array(z.intersection(CapacityReservationIdSchema, z.any()))
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(1000).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeCapacityReservations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCapacityReservations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeCapacityReservations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
