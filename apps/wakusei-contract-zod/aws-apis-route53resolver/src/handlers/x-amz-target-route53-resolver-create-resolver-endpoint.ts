import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverCreateResolverEndpoint =
  os.postXAmzTargetRoute53ResolverCreateResolverEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
