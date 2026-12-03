import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpnGatewayRouter = t.router({
  getActionCreateVpnGateway: t.procedure
    .input(
      v.object({
        AvailabilityZone: v.optional(v.string()),
        Type: v.literal('ipsec.1'),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        AmazonSideAsn: v.optional(v.pipe(v.number(), v.integer())),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateVpnGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpnGateway: t.procedure
    .input(v.object({ Action: v.literal('CreateVpnGateway'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
