import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverListFirewallRuleGroups =
  os.postXAmzTargetRoute53ResolverListFirewallRuleGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
