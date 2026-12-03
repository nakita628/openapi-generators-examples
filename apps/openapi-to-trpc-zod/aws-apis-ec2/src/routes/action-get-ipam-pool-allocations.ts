import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIpamPoolAllocationsRouter = t.router({
  getActionGetIpamPoolAllocations: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamPoolId: z.string(),
        IpamPoolAllocationId: z.string().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(1000).max(100000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetIpamPoolAllocations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIpamPoolAllocations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetIpamPoolAllocations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
