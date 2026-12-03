import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RequestIpamResourceTagSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateIpamPoolRouter = t.router({
  getActionCreateIpamPool: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamScopeId: v.string(),
        Locale: v.optional(v.string()),
        SourceIpamPoolId: v.optional(v.string()),
        Description: v.optional(v.string()),
        AddressFamily: v.picklist(['ipv4', 'ipv6']),
        AutoImport: v.optional(v.boolean()),
        PubliclyAdvertisable: v.optional(v.boolean()),
        AllocationMinNetmaskLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(128)),
        ),
        AllocationMaxNetmaskLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(128)),
        ),
        AllocationDefaultNetmaskLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(128)),
        ),
        AllocationResourceTag: v.optional(
          v.array(v.intersect([RequestIpamResourceTagSchema, v.any()])),
        ),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ClientToken: v.optional(v.string()),
        AwsService: v.optional(v.literal('ec2')),
        PublicIpSource: v.optional(v.picklist(['amazon', 'byoip'])),
        Action: v.literal('CreateIpamPool'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateIpamPool: t.procedure
    .input(v.object({ Action: v.literal('CreateIpamPool'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
