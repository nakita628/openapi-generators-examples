import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverGetResolverRulePolicy =
  os.postXAmzTargetRoute53ResolverGetResolverRulePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
