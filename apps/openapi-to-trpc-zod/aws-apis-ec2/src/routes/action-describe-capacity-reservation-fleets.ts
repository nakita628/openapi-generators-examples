import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CapacityReservationFleetIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCapacityReservationFleetsRouter = t.router({
  getActionDescribeCapacityReservationFleets: t.procedure
    .input(
      z.object({
        CapacityReservationFleetId: z
          .array(z.intersection(CapacityReservationFleetIdSchema, z.any()))
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeCapacityReservationFleets'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCapacityReservationFleets: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeCapacityReservationFleets'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
