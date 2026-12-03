import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverUpdateFirewallDomains =
  os.postXAmzTargetRoute53ResolverUpdateFirewallDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
