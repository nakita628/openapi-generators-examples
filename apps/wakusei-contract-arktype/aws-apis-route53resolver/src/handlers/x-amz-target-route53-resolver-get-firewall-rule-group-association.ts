import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociation =
  os.postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
