import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverDeleteFirewallRule =
  os.postXAmzTargetRoute53ResolverDeleteFirewallRule.handler(async ({ input }) => { throw new Error('Not implemented') })
