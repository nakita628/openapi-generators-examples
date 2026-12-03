import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFirewallEncryptionConfigurationRequestSchema,
  UpdateFirewallEncryptionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationRouter =
  t.router({
    postXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateFirewallEncryptionConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(UpdateFirewallEncryptionConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
