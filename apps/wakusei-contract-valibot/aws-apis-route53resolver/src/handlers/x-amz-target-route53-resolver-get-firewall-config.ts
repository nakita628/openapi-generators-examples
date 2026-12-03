import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverGetFirewallConfig =
  os.postXAmzTargetRoute53ResolverGetFirewallConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
