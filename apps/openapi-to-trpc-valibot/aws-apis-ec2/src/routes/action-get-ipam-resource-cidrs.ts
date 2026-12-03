import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIpamResourceCidrsRouter = t.router({
  getActionGetIpamResourceCidrs: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        IpamScopeId: v.string(),
        IpamPoolId: v.optional(v.string()),
        ResourceId: v.optional(v.string()),
        ResourceType: v.optional(
          v.picklist(['vpc', 'subnet', 'eip', 'public-ipv4-pool', 'ipv6-pool']),
        ),
        ResourceTag: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Key: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key, regardless of the tag value.',
                    ),
                  ),
                ]),
                Value: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The value for the tag.')),
                ]),
              }),
            ),
            v.description('A tag on an IPAM resource.'),
          ),
        ),
        ResourceOwner: v.optional(v.string()),
        Action: v.literal('GetIpamResourceCidrs'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIpamResourceCidrs: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetIpamResourceCidrs'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
