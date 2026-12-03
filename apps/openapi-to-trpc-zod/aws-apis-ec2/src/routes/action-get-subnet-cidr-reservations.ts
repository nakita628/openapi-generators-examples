import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetSubnetCidrReservationsRouter = t.router({
  getActionGetSubnetCidrReservations: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        SubnetId: z.string(),
        DryRun: z.boolean().exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        Action: z.literal('GetSubnetCidrReservations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSubnetCidrReservations: t.procedure
    .input(
      z.object({
        Action: z.literal('GetSubnetCidrReservations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
