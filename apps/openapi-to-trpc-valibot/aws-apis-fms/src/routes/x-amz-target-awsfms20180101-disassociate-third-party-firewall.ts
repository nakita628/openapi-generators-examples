import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateThirdPartyFirewallRequestSchema,
  DisassociateThirdPartyFirewallResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallRouter = t.router({
  postXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewall: t.procedure
    .input(DisassociateThirdPartyFirewallRequestSchema)
    .output(DisassociateThirdPartyFirewallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
