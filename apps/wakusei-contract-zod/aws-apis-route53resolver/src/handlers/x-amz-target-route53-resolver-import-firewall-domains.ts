import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverImportFirewallDomains =
  os.postXAmzTargetRoute53ResolverImportFirewallDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
