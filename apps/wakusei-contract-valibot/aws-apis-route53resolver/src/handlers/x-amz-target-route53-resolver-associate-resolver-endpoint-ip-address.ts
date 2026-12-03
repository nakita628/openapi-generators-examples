import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddress =
  os.postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddress.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
