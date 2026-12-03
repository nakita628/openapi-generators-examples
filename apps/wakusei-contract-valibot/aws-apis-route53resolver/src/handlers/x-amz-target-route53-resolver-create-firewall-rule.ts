import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverCreateFirewallRule =
  os.postXAmzTargetRoute53ResolverCreateFirewallRule.handler(async ({ input }) => { throw new Error('Not implemented') })
