import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFirewallEncryptionConfigurationRequestSchema,
  UpdateFirewallEncryptionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationRouter =
  t.router({
    postXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfiguration: t.procedure
      .input(UpdateFirewallEncryptionConfigurationRequestSchema)
      .output(UpdateFirewallEncryptionConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
