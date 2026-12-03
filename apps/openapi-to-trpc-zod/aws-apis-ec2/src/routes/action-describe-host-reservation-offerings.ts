import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeHostReservationOfferingsRouter = t.router({
  getActionDescribeHostReservationOfferings: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxDuration: z.int().exactOptional(),
        MaxResults: z.int().min(5).max(500).exactOptional(),
        MinDuration: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        OfferingId: z.string().exactOptional(),
        Action: z.literal('DescribeHostReservationOfferings'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeHostReservationOfferings: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeHostReservationOfferings'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
