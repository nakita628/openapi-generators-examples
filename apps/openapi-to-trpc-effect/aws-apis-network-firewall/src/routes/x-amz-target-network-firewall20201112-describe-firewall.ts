import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeFirewallRequestSchema, DescribeFirewallResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeFirewallRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeFirewall: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFirewallRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFirewallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
