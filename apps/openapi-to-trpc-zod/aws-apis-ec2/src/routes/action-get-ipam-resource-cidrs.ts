import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIpamResourceCidrsRouter = t.router({
  getActionGetIpamResourceCidrs: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        IpamScopeId: z.string(),
        IpamPoolId: z.string().exactOptional(),
        ResourceId: z.string().exactOptional(),
        ResourceType: z
          .enum(['vpc', 'subnet', 'eip', 'public-ipv4-pool', 'ipv6-pool'])
          .exactOptional(),
        ResourceTag: z
          .object({
            Key: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key, regardless of the tag value.',
                  }),
              )
              .exactOptional(),
            Value: z
              .intersection(StringSchema, z.any().meta({ description: 'The value for the tag.' }))
              .exactOptional(),
          })
          .meta({ description: 'A tag on an IPAM resource.' })
          .exactOptional(),
        ResourceOwner: z.string().exactOptional(),
        Action: z.literal('GetIpamResourceCidrs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIpamResourceCidrs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetIpamResourceCidrs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
