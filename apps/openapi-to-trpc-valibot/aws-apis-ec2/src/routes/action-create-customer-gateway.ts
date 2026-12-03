import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCustomerGatewayRouter = t.router({
  getActionCreateCustomerGateway: t.procedure
    .input(
      v.object({
        BgpAsn: v.optional(v.pipe(v.number(), v.integer())),
        PublicIp: v.optional(v.string()),
        CertificateArn: v.optional(v.string()),
        Type: v.literal('ipsec.1'),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DeviceName: v.optional(v.string()),
        IpAddress: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateCustomerGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCustomerGateway: t.procedure
    .input(
      v.object({ Action: v.literal('CreateCustomerGateway'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
