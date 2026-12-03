import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverListFirewallRules =
  os.postXAmzTargetRoute53ResolverListFirewallRules.handler(async ({ input }) => { throw new Error('Not implemented') })
