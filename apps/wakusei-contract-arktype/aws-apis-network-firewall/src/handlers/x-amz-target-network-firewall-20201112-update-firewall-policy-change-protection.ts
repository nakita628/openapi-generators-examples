import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtection =
  os.postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
