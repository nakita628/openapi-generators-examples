import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverListResolverRuleAssociations =
  os.postXAmzTargetRoute53ResolverListResolverRuleAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
