import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociation =
  os.postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
