import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverListResolverRules =
  os.postXAmzTargetRoute53ResolverListResolverRules.handler(async ({ input }) => { throw new Error('Not implemented') })
