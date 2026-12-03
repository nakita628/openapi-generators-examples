import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverUpdateResolverEndpoint =
  os.postXAmzTargetRoute53ResolverUpdateResolverEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
