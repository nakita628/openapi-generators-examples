import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverListResolverEndpoints =
  os.postXAmzTargetRoute53ResolverListResolverEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
