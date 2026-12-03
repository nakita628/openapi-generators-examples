import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIpamDiscoveredResourceCidrsRouter = t.router({
  getActionGetIpamDiscoveredResourceCidrs: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamResourceDiscoveryId: z.string(),
        ResourceRegion: z.string(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        Action: z.literal('GetIpamDiscoveredResourceCidrs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIpamDiscoveredResourceCidrs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetIpamDiscoveredResourceCidrs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
