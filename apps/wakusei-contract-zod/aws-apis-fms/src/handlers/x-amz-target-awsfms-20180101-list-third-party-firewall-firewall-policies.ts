import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies =
  os.postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
