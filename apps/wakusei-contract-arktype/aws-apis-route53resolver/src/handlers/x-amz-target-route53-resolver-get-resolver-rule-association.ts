import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverGetResolverRuleAssociation =
  os.postXAmzTargetRoute53ResolverGetResolverRuleAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
