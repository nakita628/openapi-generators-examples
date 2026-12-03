import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicy =
  os.postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
