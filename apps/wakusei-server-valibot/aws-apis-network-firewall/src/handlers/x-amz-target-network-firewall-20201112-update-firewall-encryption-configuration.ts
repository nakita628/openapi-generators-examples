import { os } from '@orpc/server'
import {
  UpdateFirewallEncryptionConfigurationRequestSchema,
  UpdateFirewallEncryptionConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
    description: 'A complex type that contains settings for encryption of your firewall resources.',
    successDescription: 'Success',
  })
  .input(UpdateFirewallEncryptionConfigurationRequestSchema)
  .output(UpdateFirewallEncryptionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
